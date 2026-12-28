import type { AuthenticatedRequest } from '../../auth/authenticated-request.js';
import { SlackService } from './slack.service.js';
export declare class ProjectSlackController {
    private readonly slack;
    constructor(slack: SlackService);
    status(req: AuthenticatedRequest, project: string): Promise<{
        configured: boolean;
        workspace?: undefined;
        settings?: undefined;
    } | {
        configured: boolean;
        workspace: {
            id: string;
            name: string;
        } | null;
        settings: import("../../database/schema/slack.schema.js").SlackProjectSettings | null;
    }>;
    channels(req: AuthenticatedRequest, project: string, cursor: unknown): Promise<{
        channels: {
            id: string;
            name: string;
        }[];
        nextCursor: string;
    }>;
    testDelivery(req: AuthenticatedRequest, project: string): Promise<{
        delivered: boolean;
    }>;
    authorize(req: AuthenticatedRequest, project: string): Promise<{
        url: string;
    }>;
    save(req: AuthenticatedRequest, project: string, body: unknown): Promise<import("../../database/schema/slack.schema.js").SlackProjectSettings>;
    disconnect(req: AuthenticatedRequest, project: string): Promise<void>;
    private requireOwner;
}
export declare class SlackOAuthController {
    private readonly slack;
    constructor(slack: SlackService);
    complete(req: AuthenticatedRequest, body: unknown): Promise<{
        projectId: string;
        status: string;
    }>;
}
