import { Types } from 'mongoose';
import { DatabaseService } from '../../database/database.service.js';
import type { SlackProjectSettings } from '../../database/schema/slack.schema.js';
export declare class SlackService {
    private readonly db;
    private readonly logger;
    private readonly lastDeliveryTest;
    constructor(db: DatabaseService);
    get configured(): boolean;
    private config;
    private project;
    status(owner: string, project: string): Promise<{
        configured: boolean;
        workspace?: undefined;
        settings?: undefined;
    } | {
        configured: boolean;
        workspace: {
            id: string;
            name: string;
        } | null;
        settings: SlackProjectSettings | null;
    }>;
    authorize(owner: string, project: string): Promise<{
        url: string;
    }>;
    complete(owner: string, body: unknown): Promise<{
        projectId: string;
        status: string;
    }>;
    channels(owner: string, project: string, cursor: unknown): Promise<{
        channels: {
            id: string;
            name: string;
        }[];
        nextCursor: string;
    }>;
    save(owner: string, project: string, body: unknown): Promise<SlackProjectSettings>;
    disconnect(owner: string, project: string): Promise<void>;
    testDelivery(owner: string, project: string, requestId?: string): Promise<{
        delivered: boolean;
    }>;
    installation(ownerId: Types.ObjectId): Promise<{
        teamId: string;
        token: string;
    }>;
    dashboardUrl(ownerId: Types.ObjectId, projectId: Types.ObjectId, sprintId: Types.ObjectId, taskId?: Types.ObjectId): string;
    private encryptToken;
    private decryptToken;
}
