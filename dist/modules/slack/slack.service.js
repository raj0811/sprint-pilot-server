var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var SlackService_1;
import { BadGatewayException, BadRequestException, HttpException, Logger, ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { createCipheriv, createDecipheriv, createHash, randomBytes, } from 'node:crypto';
import { DatabaseService } from '../../database/database.service.js';
import { objectBody, objectId, optionalText, requiredText, } from '../../common/validation/request-fields.js';
import { canPostToChannel, getSlackChannel, lookupSlackUser, openSlackDirectMessage, slackDiagnostic, slackRequest, slackScopes, } from './slack-api.js';
const digest = (value) => createHash('sha256').update(value).digest('hex');
function settings() {
    const clientId = process.env.SLACK_CLIENT_ID?.trim();
    const clientSecret = process.env.SLACK_CLIENT_SECRET?.trim();
    const key = process.env.SLACK_TOKEN_ENCRYPTION_KEY?.trim();
    const redirect = URL.parse(process.env.SLACK_REDIRECT_URI?.trim() ?? '');
    if (!clientId ||
        !clientSecret ||
        !key ||
        !/^[a-fA-F0-9]{64}$/.test(key) ||
        !redirect ||
        redirect.username ||
        redirect.password ||
        redirect.search ||
        redirect.hash ||
        redirect.pathname !== '/api/slack/callback' ||
        !(redirect.protocol === 'https:' ||
            (redirect.protocol === 'http:' &&
                ['localhost', '127.0.0.1'].includes(redirect.hostname)))) {
        return undefined;
    }
    return { clientId, clientSecret, key: Buffer.from(key, 'hex'), redirect };
}
let SlackService = SlackService_1 = class SlackService {
    db;
    logger = new Logger(SlackService_1.name);
    lastDeliveryTest = new Map();
    constructor(db) {
        this.db = db;
    }
    get configured() {
        return Boolean(settings());
    }
    config() {
        const config = settings();
        if (!config)
            throw new BadRequestException('Slack integration is not configured on the server.');
        return config;
    }
    async project(ownerId, projectId) {
        const project = await this.db.ProjectSchema.findOne({
            _id: projectId,
            ownerId,
            deletedAt: { $exists: false },
        })
            .select('name +slack')
            .lean()
            .exec();
        if (!project)
            throw new NotFoundException('Project not found.');
        return project;
    }
    async status(owner, project) {
        const ownerId = objectId(owner);
        const { slack } = await this.project(ownerId, objectId(project, 'projectId'));
        if (!this.configured)
            return { configured: false };
        const installation = await this.db.SlackInstallationSchema.findOne({
            ownerId,
        })
            .lean()
            .exec();
        return {
            configured: true,
            workspace: installation && {
                id: installation.teamId,
                name: installation.teamName,
            },
            settings: slack && slack.teamId === installation?.teamId ? slack : null,
        };
    }
    async authorize(owner, project) {
        const config = this.config();
        const ownerId = objectId(owner);
        const projectId = objectId(project, 'projectId');
        await this.project(ownerId, projectId);
        const installation = await this.db.SlackInstallationSchema.findOne({
            ownerId,
        })
            .lean()
            .exec();
        const state = randomBytes(32).toString('base64url');
        await this.db.SlackOAuthStateSchema.create({
            digest: digest(state),
            ownerId,
            projectId,
            expiresAt: new Date(Date.now() + 10 * 60_000),
        });
        const url = new URL('https://slack.com/oauth/v2/authorize');
        url.search = new URLSearchParams({
            client_id: config.clientId,
            redirect_uri: config.redirect.href,
            state,
            scope: slackScopes.join(','),
            ...(installation && { team: installation.teamId }),
        }).toString();
        return { url: url.href };
    }
    async complete(owner, body) {
        const config = this.config();
        const ownerId = objectId(owner);
        const input = objectBody(body);
        const state = requiredText(input.state, 'state', 43);
        if (!/^[A-Za-z0-9_-]{43}$/.test(state))
            throw new BadRequestException('Invalid Slack connection state.');
        const flow = await this.db.SlackOAuthStateSchema.findOneAndDelete({
            digest: digest(state),
            ownerId,
            expiresAt: { $gt: new Date() },
        })
            .lean()
            .exec();
        if (!flow)
            throw new BadRequestException('Slack connection expired. Start again from your project.');
        const projectId = String(flow.projectId);
        try {
            await this.project(ownerId, flow.projectId);
            if (input.error)
                return { projectId, status: 'cancelled' };
            const code = requiredText(input.code, 'code', 2048);
            const result = await slackRequest('oauth.v2.access', undefined, new URLSearchParams({
                code,
                client_id: config.clientId,
                client_secret: config.clientSecret,
                redirect_uri: config.redirect.href,
            }));
            const { team, access_token: token } = result;
            if (!team ||
                !/^[T][A-Z0-9]{2,39}$/.test(team.id) ||
                typeof team.name !== 'string' ||
                typeof token !== 'string' ||
                !token.startsWith('xoxb-') ||
                result.token_type !== 'bot' ||
                result.is_enterprise_install ||
                result.expires_in ||
                !slackScopes.every((scope) => result.scope?.split(',').includes(scope))) {
                return { projectId, status: 'unsupported' };
            }
            const encryptedToken = this.encryptToken(ownerId, team.id, token);
            try {
                await this.db.SlackInstallationSchema.updateOne({ ownerId, teamId: team.id }, {
                    $set: { teamName: team.name.slice(0, 120), encryptedToken },
                    $setOnInsert: { ownerId, teamId: team.id },
                }, { upsert: true }).exec();
            }
            catch (cause) {
                if (cause?.code === 11000) {
                    return { projectId, status: 'workspace-mismatch' };
                }
                throw cause;
            }
            return { projectId, status: 'connected' };
        }
        catch {
            return { projectId, status: 'error' };
        }
    }
    async channels(owner, project, cursor) {
        const ownerId = objectId(owner);
        await this.project(ownerId, objectId(project, 'projectId'));
        const { token } = await this.installation(ownerId);
        const next = optionalText(cursor, 'cursor', 512);
        const result = await slackRequest('conversations.list', token, new URLSearchParams({
            types: 'public_channel,private_channel',
            exclude_archived: 'true',
            limit: '200',
            ...(next && { cursor: next }),
        }));
        return {
            channels: (result.channels ?? [])
                .filter(canPostToChannel)
                .map(({ id, name }) => ({ id, name })),
            nextCursor: result.response_metadata?.next_cursor ?? '',
        };
    }
    async save(owner, project, body) {
        const ownerId = objectId(owner);
        const projectId = objectId(project, 'projectId');
        const { slack: previous } = await this.project(ownerId, projectId);
        const input = objectBody(body);
        const channelId = requiredText(input.channelId, 'channelId', 40);
        if (!/^[CG][A-Z0-9]{2,39}$/.test(channelId))
            throw new BadRequestException('Choose a Slack channel.');
        const { token, teamId } = await this.installation(ownerId);
        const channel = await getSlackChannel(token, channelId);
        if (!channel)
            throw new BadRequestException('Choose an internal channel that the SprintPilot bot has joined.');
        const { announceSprints, announceTasks, notifyAssignees, mentionAssignees, } = input;
        if (typeof announceSprints !== 'boolean' ||
            typeof announceTasks !== 'boolean' ||
            typeof notifyAssignees !== 'boolean' ||
            (mentionAssignees !== undefined && typeof mentionAssignees !== 'boolean')) {
            throw new BadRequestException('Choose which Slack notifications to send.');
        }
        const slack = {
            teamId,
            channelId,
            channelName: channel.name,
            announceSprints,
            announceTasks,
            notifyAssignees,
            mentionAssignees: mentionAssignees ?? previous?.mentionAssignees ?? false,
        };
        const result = await this.db.ProjectSchema.updateOne({ _id: projectId, ownerId, deletedAt: { $exists: false } }, { $set: { slack } }).exec();
        if (!result.matchedCount)
            throw new NotFoundException('Project not found.');
        return slack;
    }
    async disconnect(owner, project) {
        const result = await this.db.ProjectSchema.updateOne({
            _id: objectId(project, 'projectId'),
            ownerId: objectId(owner),
            deletedAt: { $exists: false },
        }, { $unset: { slack: 1 } }).exec();
        if (!result.matchedCount)
            throw new NotFoundException('Project not found.');
    }
    async testDelivery(owner, project, requestId) {
        const ownerId = objectId(owner);
        await this.project(ownerId, objectId(project, 'projectId'));
        const now = Date.now();
        for (const [id, time] of this.lastDeliveryTest) {
            if (now - time >= 30_000)
                this.lastDeliveryTest.delete(id);
        }
        if (this.lastDeliveryTest.has(owner) ||
            this.lastDeliveryTest.size >= 1_000) {
            throw new HttpException('Wait 30 seconds before sending another Slack test.', 429);
        }
        this.lastDeliveryTest.set(owner, now);
        const { teamId, token } = await this.installation(ownerId);
        const account = await this.db.UserSchema.findById(ownerId)
            .select('email')
            .lean()
            .exec();
        if (!account?.email)
            throw new BadRequestException('Your SprintPilot account needs an email address.');
        let step = 'lookup_user';
        try {
            const user = await lookupSlackUser(token, teamId, account.email);
            if (!user) {
                throw new BadRequestException('Your email does not match an eligible Slack account in the connected workspace.');
            }
            step = 'open_dm';
            const channel = await openSlackDirectMessage(token, user);
            step = 'post_message';
            await slackRequest('chat.postMessage', token, {
                channel,
                text: 'SprintPilot Slack delivery test. Your private notification connection is working.',
                unfurl_links: false,
                unfurl_media: false,
            });
            this.logger.log({ event: 'slack_test_delivery_sent', requestId, step });
            return { delivered: true };
        }
        catch (error) {
            this.logger.warn({
                event: 'slack_test_delivery_failed',
                requestId,
                step,
                ...slackDiagnostic(error),
            });
            if (slackDiagnostic(error).providerCode === 'messages_tab_disabled') {
                throw new ConflictException('Enable the Slack app?s Messages Tab under App Home before testing private messages.');
            }
            if (error instanceof BadRequestException)
                throw error;
            throw new BadGatewayException('Slack test delivery failed. Check the backend logs.');
        }
    }
    async installation(ownerId) {
        const installation = await this.db.SlackInstallationSchema.findOne({
            ownerId,
        })
            .select('+encryptedToken')
            .lean()
            .exec();
        if (!installation)
            throw new ConflictException('Connect your Slack workspace first.');
        return {
            teamId: installation.teamId,
            token: this.decryptToken(installation),
        };
    }
    dashboardUrl(ownerId, projectId, sprintId, taskId) {
        const url = new URL('/dashboard', this.config().redirect.origin);
        url.search = new URLSearchParams({
            workspace: String(ownerId),
            project: String(projectId),
            sprint: String(sprintId),
            ...(taskId && { task: String(taskId) }),
        }).toString();
        return url.href;
    }
    encryptToken(ownerId, teamId, token) {
        const iv = randomBytes(12);
        const cipher = createCipheriv('aes-256-gcm', this.config().key, iv);
        cipher.setAAD(Buffer.from(`${ownerId}:${teamId}`));
        const encrypted = Buffer.concat([
            cipher.update(token, 'utf8'),
            cipher.final(),
        ]);
        return [iv, cipher.getAuthTag(), encrypted]
            .map((part) => part.toString('base64url'))
            .join('.');
    }
    decryptToken(installation) {
        const [iv, tag, encrypted] = installation.encryptedToken
            .split('.')
            .map((part) => Buffer.from(part, 'base64url'));
        const decipher = createDecipheriv('aes-256-gcm', this.config().key, iv);
        decipher.setAAD(Buffer.from(`${installation.ownerId}:${installation.teamId}`));
        decipher.setAuthTag(tag);
        return Buffer.concat([
            decipher.update(encrypted),
            decipher.final(),
        ]).toString('utf8');
    }
};
SlackService = SlackService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService])
], SlackService);
export { SlackService };
//# sourceMappingURL=slack.service.js.map