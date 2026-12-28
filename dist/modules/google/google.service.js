var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadGatewayException, BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException, ServiceUnavailableException, UnauthorizedException, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createCipheriv, createDecipheriv, randomBytes, randomUUID, } from 'node:crypto';
import { AuthService } from '../../auth/auth.service.js';
import { DatabaseService } from '../../database/database.service.js';
import { objectId } from '../../common/validation/request-fields.js';
const driveScope = 'https://www.googleapis.com/auth/drive.file';
const calendarScope = 'https://www.googleapis.com/auth/calendar.freebusy';
const tokenUrl = 'https://oauth2.googleapis.com/token';
const driveUrl = 'https://www.googleapis.com/drive/v3/files';
const fileFields = 'id,name,mimeType';
const opaque = /^[a-zA-Z0-9_-]{43}$/;
let GoogleService = class GoogleService {
    config;
    database;
    auth;
    constructor(config, database, auth) {
        this.config = config;
        this.database = database;
        this.auth = auth;
    }
    get settings() {
        const clientId = this.config.get('GOOGLE_CLIENT_ID');
        const secret = this.config.get('GOOGLE_CLIENT_SECRET');
        const redirect = this.config.get('GOOGLE_REDIRECT_URI');
        const key = this.config.get('GOOGLE_TOKEN_KEY');
        if (!clientId ||
            !secret ||
            !redirect ||
            !key ||
            !/^[\da-f]{64}$/i.test(key))
            return null;
        return { clientId, secret, redirect, key: Buffer.from(key, 'hex') };
    }
    credentials() {
        const settings = this.settings;
        if (!settings)
            throw new ServiceUnavailableException('Google integration is unavailable.');
        return settings;
    }
    authorize(state, challenge, connect) {
        if (typeof state !== 'string' ||
            !opaque.test(state) ||
            typeof challenge !== 'string' ||
            !opaque.test(challenge)) {
            throw new BadRequestException('Invalid Google authorization request.');
        }
        const { clientId, redirect } = this.credentials();
        const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
        url.search = new URLSearchParams({
            client_id: clientId,
            redirect_uri: redirect,
            response_type: 'code',
            state,
            code_challenge: challenge,
            code_challenge_method: 'S256',
            scope: connect
                ? `openid email ${driveScope} ${calendarScope}`
                : 'openid email profile',
            prompt: connect ? 'consent select_account' : 'select_account',
            ...(connect ? { access_type: 'offline' } : {}),
        }).toString();
        return { url: url.href };
    }
    async signIn(code, verifier) {
        const tokens = await this.exchange(code, verifier);
        const identity = await this.identity(tokens);
        return this.auth.loginWithGoogle(identity.sub, identity.email, identity.name);
    }
    async connect(userId, code, verifier) {
        const users = this.database.UserSchema;
        const user = await users
            .findById(userId)
            .select('+googleRefreshToken +googleRevokingUntil');
        if (!user)
            throw new ForbiddenException('Sign in to connect Google.');
        const startedAt = new Date();
        if (user.googleRevokingUntil && user.googleRevokingUntil > startedAt) {
            throw new ConflictException('Google is disconnecting. Try again shortly.');
        }
        const tokens = await this.exchange(code, verifier);
        const identity = await this.identity(tokens);
        const scopes = (tokens.scope ?? '')
            .split(' ')
            .filter((scope) => scope === driveScope || scope === calendarScope);
        if (!scopes.length || !tokens.refresh_token) {
            throw new BadRequestException('Allow Calendar or Drive access to connect Google apps.');
        }
        if (identity.email !== user.email ||
            (user.googleSubject && user.googleSubject !== identity.sub)) {
            throw new ForbiddenException('Choose the Google account that matches your SprintPilot email.');
        }
        const refreshToken = this.encrypt(userId, tokens.refresh_token);
        try {
            const updated = await users.updateOne({
                _id: userId,
                email: identity.email,
                googleSubject: user.googleSubject ?? { $exists: false },
                googleRefreshToken: user.googleRefreshToken ?? { $exists: false },
                $or: [
                    { googleRevokingUntil: { $exists: false } },
                    { googleRevokingUntil: { $lte: startedAt } },
                ],
            }, {
                $set: {
                    googleSubject: identity.sub,
                    googleRefreshToken: refreshToken,
                    googleScopes: scopes,
                },
            });
            if (!updated.matchedCount)
                throw new ConflictException('The Google account changed. Try again.');
        }
        catch (error) {
            if (typeof error === 'object' &&
                error !== null &&
                'code' in error &&
                error.code === 11000) {
                throw new ConflictException('This Google account is already linked.');
            }
            throw error;
        }
        return { connected: true };
    }
    async status(userId) {
        const user = await this.database.UserSchema.findById(userId);
        return {
            enabled: Boolean(this.settings),
            email: user?.email ?? '',
            drive: user?.googleScopes?.includes(driveScope) ?? false,
            calendar: user?.googleScopes?.includes(calendarScope) ?? false,
        };
    }
    async disconnect(userId) {
        const users = this.database.UserSchema;
        const user = await users.findById(userId).select('+googleRefreshToken');
        if (!user?.googleRefreshToken)
            return { disconnected: true, revoked: true };
        const encrypted = user.googleRefreshToken;
        const revokingUntil = new Date(Date.now() + 15_000);
        const removed = await users.updateOne({ _id: userId, googleRefreshToken: encrypted }, {
            $unset: { googleRefreshToken: 1, googleScopes: 1 },
            $set: { googleRevokingUntil: revokingUntil },
        });
        if (!removed.matchedCount)
            throw new ConflictException('The Google connection changed. Refresh and try again.');
        let revoked = false;
        try {
            const response = await this.request('https://oauth2.googleapis.com/revoke', {
                method: 'POST',
                body: new URLSearchParams({ token: this.decrypt(userId, encrypted) }),
            });
            revoked = response.ok;
        }
        catch {
        }
        await users.updateOne({ _id: userId, googleRevokingUntil: revokingUntil }, { $unset: { googleRevokingUntil: 1 } });
        return { disconnected: true, revoked };
    }
    async files(userId) {
        const endpoint = new URL(driveUrl);
        endpoint.search = new URLSearchParams({
            q: 'trashed = false',
            fields: `files(${fileFields})`,
            pageSize: '25',
            orderBy: 'modifiedTime desc',
        }).toString();
        const result = await this.googleJson(endpoint.href, await this.access(userId, driveScope));
        return (result.files ?? []).map(fileLink);
    }
    async availability(userId) {
        const now = Date.now();
        const result = await this.googleJson('https://www.googleapis.com/calendar/v3/freeBusy', await this.access(userId, calendarScope), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                timeMin: new Date(now).toISOString(),
                timeMax: new Date(now + 7 * 86_400_000).toISOString(),
                items: [{ id: 'primary' }],
            }),
        });
        const [calendar] = Object.values(result.calendars ?? {});
        if (!calendar?.busy || calendar.errors?.length)
            throw new BadGatewayException('Google Calendar availability is unavailable.');
        return calendar.busy;
    }
    async exportSprint(userId, projectId, sprintId, format) {
        if (format !== 'docs' && format !== 'sheets')
            throw new BadRequestException('Choose Docs or Sheets.');
        const scope = { ownerId: objectId(userId), projectId: objectId(projectId) };
        const sprint = await this.database.SprintSchema.findOne({
            ...scope,
            _id: objectId(sprintId),
        })
            .select('name goal')
            .lean();
        if (!sprint)
            throw new NotFoundException('Sprint not found.');
        const tasks = await this.database.TaskSchema.find({
            ...scope,
            sprintId: sprint._id,
        })
            .select('title status')
            .sort({ order: 1, _id: 1 })
            .limit(1001)
            .lean();
        if (tasks.length > 1000)
            throw new BadRequestException('Sprint exports support up to 1,000 tasks.');
        const title = sprint.name;
        const rows = tasks.map(({ title, status }) => [title, status]);
        const boundary = randomUUID();
        const mimeType = format === 'docs'
            ? 'application/vnd.google-apps.document'
            : 'application/vnd.google-apps.spreadsheet';
        const contentType = format === 'docs' ? 'text/plain' : 'text/csv';
        const content = format === 'docs'
            ? [
                title,
                sprint.goal ?? '',
                '',
                ...rows.map(([task, status]) => `[${status}] ${task}`),
            ].join('\n')
            : [['Task', 'Status'], ...rows]
                .map((row) => row.map(csvCell).join(','))
                .join('\r\n');
        const metadata = JSON.stringify({ name: title.trim(), mimeType });
        const file = await this.googleJson(`https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=${fileFields}`, await this.access(userId, driveScope), {
            method: 'POST',
            headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
            body: `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n--${boundary}\r\nContent-Type: ${contentType}; charset=UTF-8\r\n\r\n${content}\r\n--${boundary}--\r\n`,
        });
        return fileLink(file);
    }
    async exchange(code, verifier) {
        if (typeof code !== 'string' ||
            !code ||
            code.length > 4096 ||
            typeof verifier !== 'string' ||
            !opaque.test(verifier)) {
            throw new BadRequestException('Invalid Google callback.');
        }
        return this.token({
            code,
            code_verifier: verifier,
            grant_type: 'authorization_code',
            redirect_uri: this.credentials().redirect,
        });
    }
    async identity(tokens) {
        const profile = await this.googleJson('https://openidconnect.googleapis.com/v1/userinfo', tokens.access_token);
        if (typeof profile.sub !== 'string' ||
            !profile.sub ||
            profile.email_verified !== true ||
            typeof profile.email !== 'string' ||
            profile.email.length > 254 ||
            !/^\S+@\S+\.\S+$/.test(profile.email)) {
            throw new UnauthorizedException('Choose a Google account with a verified email.');
        }
        const email = profile.email.toLowerCase();
        const name = typeof profile.name === 'string' ? profile.name.trim().slice(0, 100) : '';
        return {
            sub: profile.sub,
            email,
            name: name || email.split('@')[0].slice(0, 100),
        };
    }
    async access(userId, scope) {
        const user = await this.database.UserSchema.findById(userId).select('+googleRefreshToken');
        if (!user?.googleRefreshToken || !user.googleScopes?.includes(scope)) {
            throw new ForbiddenException('Connect the required Google app first.');
        }
        const tokens = await this.token({
            grant_type: 'refresh_token',
            refresh_token: this.decrypt(userId, user.googleRefreshToken),
        });
        return tokens.access_token;
    }
    async token(params) {
        const { clientId, secret } = this.credentials();
        const response = await this.request(tokenUrl, {
            method: 'POST',
            body: new URLSearchParams({
                client_id: clientId,
                client_secret: secret,
                ...params,
            }),
        });
        if (response.status === 400 || response.status === 401) {
            throw new ForbiddenException('Google authorization expired or was revoked. Connect Google again.');
        }
        const tokens = await this.read(response);
        if (typeof tokens.access_token !== 'string' || !tokens.access_token)
            throw new BadGatewayException();
        return { ...tokens, access_token: tokens.access_token };
    }
    async googleJson(url, token, init = {}) {
        const headers = new Headers(init.headers);
        headers.set('Authorization', `Bearer ${token}`);
        return this.read(await this.request(url, { ...init, headers }));
    }
    async request(url, init) {
        try {
            return await fetch(url, {
                ...init,
                redirect: 'error',
                signal: AbortSignal.timeout(6500),
            });
        }
        catch {
            throw new BadGatewayException('Could not reach Google.');
        }
    }
    async read(response) {
        if (!response.ok)
            throw new BadGatewayException('Google could not complete the request.');
        return (await response.json().catch(() => {
            throw new BadGatewayException('Invalid response from Google.');
        }));
    }
    encrypt(userId, value) {
        const iv = randomBytes(12);
        const cipher = createCipheriv('aes-256-gcm', this.credentials().key, iv);
        cipher.setAAD(Buffer.from(userId));
        return Buffer.concat([
            iv,
            cipher.update(value),
            cipher.final(),
            cipher.getAuthTag(),
        ]).toString('base64url');
    }
    decrypt(userId, encrypted) {
        const data = Buffer.from(encrypted, 'base64url');
        const decipher = createDecipheriv('aes-256-gcm', this.credentials().key, data.subarray(0, 12));
        decipher.setAAD(Buffer.from(userId));
        decipher.setAuthTag(data.subarray(-16));
        try {
            return Buffer.concat([
                decipher.update(data.subarray(12, -16)),
                decipher.final(),
            ]).toString();
        }
        catch {
            throw new ForbiddenException('Reconnect Google to restore access.');
        }
    }
};
GoogleService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService,
        DatabaseService,
        AuthService])
], GoogleService);
export { GoogleService };
function csvCell(value) {
    const safe = /^[\s\u0000-\u001f]*[=+@-]/.test(value) ? "'" + value : value;
    return '"' + safe.replaceAll('"', '""') + '"';
}
function fileLink({ id, name, mimeType }) {
    const url = new URL('https://drive.google.com/open');
    url.searchParams.set('id', id);
    return { id, name, mimeType, url: url.href };
}
//# sourceMappingURL=google.service.js.map