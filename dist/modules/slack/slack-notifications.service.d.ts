import { type OnModuleDestroy, type OnModuleInit } from '@nestjs/common';
import type { Types } from 'mongoose';
import { DatabaseService } from '../../database/database.service.js';
import type { SlackEventKind } from '../../database/schema/slack.schema.js';
import { SlackService } from './slack.service.js';
type Event = {
    kind: Exclude<SlackEventKind, 'assignment_channel'>;
    itemId: Types.ObjectId;
    assigneeIds?: Types.ObjectId[];
};
export declare class SlackNotificationsService implements OnModuleInit, OnModuleDestroy {
    private readonly db;
    private readonly slack;
    private readonly logger;
    private timer?;
    private running?;
    constructor(db: DatabaseService, slack: SlackService);
    onModuleInit(): void;
    onModuleDestroy(): Promise<void>;
    enqueue(ownerId: Types.ObjectId, projectId: Types.ObjectId, events: Event[]): Promise<void>;
    private project;
    private deliverNext;
    private send;
}
export {};
