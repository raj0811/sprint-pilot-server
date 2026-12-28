var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var SlackNotificationsService_1;
import { Injectable, Logger, } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { DatabaseService } from '../../database/database.service.js';
import { getSlackChannel, lookupSlackUser, openSlackDirectMessage, slackDiagnostic, SlackApiError, slackRequest, } from './slack-api.js';
import { SlackService } from './slack.service.js';
const enabled = (settings, kind) => {
    switch (kind) {
        case 'sprint':
            return settings.announceSprints;
        case 'task':
            return settings.announceTasks;
        case 'assignment':
            return settings.notifyAssignees;
        case 'assignment_channel':
            return settings.mentionAssignees === true;
    }
};
let SlackNotificationsService = SlackNotificationsService_1 = class SlackNotificationsService {
    db;
    slack;
    logger = new Logger(SlackNotificationsService_1.name);
    timer;
    running;
    constructor(db, slack) {
        this.db = db;
        this.slack = slack;
    }
    onModuleInit() {
        if (!this.slack.configured)
            return;
        this.timer = setInterval(() => {
            this.running ??= this.deliverNext()
                .catch(() => {
                this.logger.warn('Slack notification processing failed.');
            })
                .finally(() => {
                this.running = undefined;
            });
        }, 2000);
        this.timer.unref();
    }
    async onModuleDestroy() {
        clearInterval(this.timer);
        await this.running;
    }
    async enqueue(ownerId, projectId, events) {
        if (!events.length || !this.slack.configured)
            return;
        try {
            const { slack } = (await this.project(ownerId, projectId)) ?? {};
            if (!slack)
                return;
            const batchId = randomUUID();
            const jobs = events.flatMap(({ kind, itemId, assigneeIds }) => {
                const kinds = kind === 'assignment' ? ['assignment', 'assignment_channel'] : [kind];
                const recipients = kind === 'assignment' ? (assigneeIds ?? []) : [undefined];
                return kinds
                    .filter((destination) => enabled(slack, destination))
                    .flatMap((destination) => recipients.map((assigneeId) => ({
                    key: [
                        ownerId,
                        projectId,
                        destination,
                        itemId,
                        ...(assigneeId ? [assigneeId, batchId] : []),
                    ].join(':'),
                    ownerId,
                    projectId,
                    kind: destination,
                    itemId,
                    assigneeId,
                    teamId: slack.teamId,
                    channelId: slack.channelId,
                    status: 'pending',
                    attempts: 0,
                    nextAttemptAt: new Date(),
                })));
            });
            if (jobs.length)
                await this.db.SlackNotificationSchema.bulkWrite(jobs.map((job) => ({
                    updateOne: {
                        filter: { key: job.key },
                        update: { $setOnInsert: job },
                        upsert: true,
                    },
                })), { ordered: false });
        }
        catch {
            this.logger.warn('Could not queue Slack notifications for a saved change.');
        }
    }
    project(ownerId, projectId) {
        return this.db.ProjectSchema.findOne({
            _id: projectId,
            ownerId,
            deletedAt: { $exists: false },
        })
            .select('name +slack')
            .lean()
            .exec();
    }
    async deliverNext() {
        const model = this.db.SlackNotificationSchema;
        const lease = new Date(Date.now() + 60_000);
        const job = await model
            .findOneAndUpdate({ status: 'pending', nextAttemptAt: { $lte: new Date() } }, { $set: { nextAttemptAt: lease }, $inc: { attempts: 1 } }, { returnDocument: 'after', sort: { nextAttemptAt: 1 } })
            .lean()
            .exec();
        if (!job)
            return;
        const scope = {
            _id: job._id,
            status: 'pending',
            nextAttemptAt: lease,
            attempts: job.attempts,
        };
        let status;
        try {
            const skipReason = await this.send(job);
            status = skipReason ? 'skipped' : 'sent';
            if (skipReason)
                this.logger.warn({
                    event: 'slack_notification_skipped',
                    jobId: String(job._id),
                    kind: job.kind,
                    reason: skipReason,
                });
        }
        catch (error) {
            const diagnostic = {
                jobId: String(job._id),
                kind: job.kind,
                attempt: job.attempts,
                ...slackDiagnostic(error),
            };
            if (error instanceof SlackApiError &&
                error.transient &&
                job.attempts < 5) {
                const delay = Math.max(error.retryAfterMs ?? 0, 5_000 * 2 ** (job.attempts - 1));
                await model
                    .updateOne(scope, {
                    $set: { nextAttemptAt: new Date(Date.now() + delay) },
                })
                    .exec();
                this.logger.warn({ event: 'slack_notification_retry', ...diagnostic });
                return;
            }
            this.logger.warn({ event: 'slack_notification_failed', ...diagnostic });
            status = 'failed';
        }
        await model
            .updateOne(scope, {
            $set: {
                status,
                expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60_000),
            },
        })
            .exec();
    }
    async send(job) {
        const { ownerId, projectId, kind, itemId, assigneeId } = job;
        const project = await this.project(ownerId, projectId);
        const settings = project?.slack;
        if (!project ||
            !settings ||
            settings.teamId !== job.teamId ||
            settings.channelId !== job.channelId ||
            !enabled(settings, kind))
            return 'project_notifications_changed';
        const { token, teamId } = await this.slack.installation(ownerId);
        if (teamId !== settings.teamId)
            return 'workspace_mismatch';
        const scope = { ownerId, projectId };
        const task = kind !== 'sprint' &&
            (await this.db.TaskSchema.findOne({ ...scope, _id: itemId })
                .lean()
                .exec());
        if (kind !== 'sprint' && !task)
            return 'task_unavailable';
        const sprint = await this.db.SprintSchema.findOne({
            ...scope,
            _id: task ? task.sprintId : itemId,
        })
            .lean()
            .exec();
        if (!sprint)
            return 'sprint_unavailable';
        let destination = settings.channelId;
        let mentionedUser;
        if (kind === 'assignment' || kind === 'assignment_channel') {
            if (!task ||
                !assigneeId ||
                !task.assigneeIds?.some((id) => id.equals(assigneeId)))
                return 'assignment_removed';
            if (!assigneeId.equals(ownerId) &&
                !(await this.db.WorkspaceMemberSchema.exists({
                    ownerId,
                    userId: assigneeId,
                    $or: [
                        { access: { $ne: 'project' } },
                        { [`projectAccess.${projectId}`]: { $in: ['viewer', 'editor'] } },
                    ],
                })))
                return 'member_access_revoked';
            const member = await this.db.UserSchema.findById(assigneeId)
                .select('email')
                .lean()
                .exec();
            if (!member)
                return 'member_unavailable';
            try {
                const user = await lookupSlackUser(token, teamId, member.email);
                if (!user)
                    return 'slack_user_ineligible';
                if (kind === 'assignment_channel')
                    mentionedUser = user;
                else
                    destination = await openSlackDirectMessage(token, user);
            }
            catch (error) {
                if (error instanceof SlackApiError &&
                    error.errorCode === 'users_not_found')
                    return 'slack_email_unmatched';
                throw error;
            }
        }
        if (kind !== 'assignment' && !(await getSlackChannel(token, destination))) {
            return 'channel_unavailable';
        }
        const heading = kind === 'assignment'
            ? 'Task assigned to you'
            : kind === 'assignment_channel'
                ? 'Task assigned'
                : task
                    ? task.parentTaskId
                        ? 'New subtask'
                        : 'New task'
                    : 'New sprint';
        const url = this.slack.dashboardUrl(ownerId, projectId, sprint._id, task ? (task.parentTaskId ?? task._id) : undefined);
        const title = task ? task.title : sprint.name;
        const end = (task ? (task.endDate ?? task.dueDate) : sprint.endDate)
            ?.toISOString()
            .slice(0, 10);
        const detail = [
            title,
            `Project · ${project.name}`,
            `Sprint · ${sprint.name}`,
            ...(task
                ? [`Priority · ${task.priority}`, `Status · ${task.status}`]
                : []),
            ...(end ? [`End date · ${end}`] : []),
        ].join('\n');
        await slackRequest('chat.postMessage', token, {
            channel: destination,
            text: heading,
            unfurl_links: false,
            unfurl_media: false,
            blocks: [
                { type: 'header', text: { type: 'plain_text', text: heading } },
                ...(mentionedUser
                    ? [
                        {
                            type: 'section',
                            text: {
                                type: 'mrkdwn',
                                text: `Assigned to <@${mentionedUser}>`,
                            },
                        },
                    ]
                    : []),
                { type: 'section', text: { type: 'plain_text', text: detail } },
                {
                    type: 'section',
                    text: {
                        type: 'mrkdwn',
                        text: `<${url}|${task ? 'View task' : 'View sprint'}>`,
                    },
                },
            ],
        });
        return undefined;
    }
};
SlackNotificationsService = SlackNotificationsService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService,
        SlackService])
], SlackNotificationsService);
export { SlackNotificationsService };
//# sourceMappingURL=slack-notifications.service.js.map