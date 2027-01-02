var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, UnauthorizedException, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHmac, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { DatabaseService } from '../database/database.service.js';
const scrypt = promisify(scryptCallback);
const accessTokenLifetimeSeconds = 30 * 24 * 60 * 60;
let AuthService = class AuthService {
    databaseService;
    jwtSecret;
    constructor(databaseService, config) {
        this.databaseService = databaseService;
        this.jwtSecret = config.getOrThrow('JWT_SECRET');
    }
    async register(name, email, password) {
        const normalizedEmail = email.trim().toLowerCase();
        if (await this.databaseService.UserSchema.exists({ email: normalizedEmail })) {
            throw new ConflictException('An account with this email already exists.');
        }
        const passwordHash = await this.hashPassword(password);
        try {
            const user = await this.databaseService.UserSchema.create({
                name: name.trim(), email: normalizedEmail, passwordHash,
            });
            return { user: this.publicUser(user), accessToken: this.signToken(user) };
        }
        catch (error) {
            if (isDuplicateKeyError(error)) {
                throw new ConflictException('An account with this email already exists.');
            }
            throw error;
        }
    }
    async login(email, password) {
        const user = await this.databaseService.UserSchema.findOne({
            email: email.trim().toLowerCase(),
        }).select('+passwordHash').exec();
        if (!user?.passwordHash || !(await this.verifyPassword(password, user.passwordHash))) {
            throw new UnauthorizedException('Invalid email or password.');
        }
        return { user: this.publicUser(user), accessToken: this.signToken(user) };
    }
    async loginWithGoogle(subject, email, name) {
        const users = this.databaseService.UserSchema;
        const existing = await users.findOne({ googleSubject: subject });
        if (existing)
            return { user: this.publicUser(existing), accessToken: this.signToken(existing) };
        try {
            const user = await users.create({ name, email, googleSubject: subject });
            return { user: this.publicUser(user), accessToken: this.signToken(user) };
        }
        catch (error) {
            if (!isDuplicateKeyError(error))
                throw error;
            const concurrent = await users.findOne({ googleSubject: subject });
            if (concurrent)
                return { user: this.publicUser(concurrent), accessToken: this.signToken(concurrent) };
            throw new ConflictException('Sign in with your password, then link Google from Connected apps.');
        }
    }
    async profile(userId) {
        const user = await this.databaseService.UserSchema.findById(userId)
            .select('+passwordHash')
            .exec();
        if (!user)
            throw new UnauthorizedException('Account not found.');
        return { ...this.publicUser(user), hasPassword: Boolean(user.passwordHash) };
    }
    async updateName(userId, name) {
        const user = await this.databaseService.UserSchema.findByIdAndUpdate(userId, { $set: { name: name.trim() } }, { returnDocument: 'after', runValidators: true }).exec();
        if (!user)
            throw new UnauthorizedException('Account not found.');
        return this.publicUser(user);
    }
    async changePassword(userId, currentPassword, newPassword) {
        const user = await this.databaseService.UserSchema.findById(userId)
            .select('+passwordHash')
            .exec();
        if (!user)
            throw new UnauthorizedException('Account not found.');
        if (!user.passwordHash)
            throw new BadRequestException('This account signs in with Google and has no password.');
        if (!(await this.verifyPassword(currentPassword, user.passwordHash)))
            throw new BadRequestException('Your current password is incorrect.');
        user.passwordHash = await this.hashPassword(newPassword);
        await user.save();
    }
    verifyToken(token) {
        try {
            const [encodedHeader, encodedPayload, signature, extra] = token.split('.');
            if (!encodedHeader || !encodedPayload || !signature || extra !== undefined)
                throw new Error();
            const header = JSON.parse(Buffer.from(encodedHeader, 'base64url').toString());
            if (header.alg !== 'HS256' || header.typ !== 'JWT')
                throw new Error();
            const expected = this.signature(`${encodedHeader}.${encodedPayload}`);
            const actualBuffer = Buffer.from(signature, 'base64url');
            const expectedBuffer = Buffer.from(expected, 'base64url');
            if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer))
                throw new Error();
            const claims = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString());
            if (typeof claims.sub !== 'string' || typeof claims.email !== 'string' ||
                typeof claims.exp !== 'number' || claims.exp <= Math.floor(Date.now() / 1000))
                throw new Error();
            return claims;
        }
        catch {
            throw new UnauthorizedException('Invalid or expired access token.');
        }
    }
    async hashPassword(password) {
        const salt = randomBytes(16);
        const derived = (await scrypt(password, salt, 64));
        return `scrypt$${salt.toString('base64url')}$${derived.toString('base64url')}`;
    }
    async verifyPassword(password, stored) {
        const [algorithm, saltText, hashText] = stored.split('$');
        if (algorithm !== 'scrypt' || !saltText || !hashText)
            return false;
        const expected = Buffer.from(hashText, 'base64url');
        const actual = (await scrypt(password, Buffer.from(saltText, 'base64url'), expected.length));
        return expected.length === actual.length && timingSafeEqual(expected, actual);
    }
    signToken(user) {
        const now = Math.floor(Date.now() / 1000);
        const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
        const payload = Buffer.from(JSON.stringify({
            sub: user._id.toString(),
            email: user.email,
            iat: now,
            exp: now + accessTokenLifetimeSeconds,
        })).toString('base64url');
        const data = `${header}.${payload}`;
        return `${data}.${this.signature(data)}`;
    }
    signature(value) {
        return createHmac('sha256', this.jwtSecret).update(value).digest('base64url');
    }
    publicUser(user) {
        return { id: user._id.toString(), name: user.name, email: user.email };
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService,
        ConfigService])
], AuthService);
export { AuthService };
function isDuplicateKeyError(error) {
    return typeof error === 'object' && error !== null && 'code' in error && error.code === 11000;
}
//# sourceMappingURL=auth.service.js.map