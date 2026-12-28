import { DatabaseService } from '../../database/database.service.js';
import type { PlanningResult } from '../../database/schema/planning-run.schema.js';
import { SlackNotificationsService } from '../slack/slack-notifications.service.js';
export declare class PlanningService {
    private readonly db;
    private readonly slack;
    private readonly logger;
    private readonly lastRequest;
    constructor(db: DatabaseService, slack: SlackNotificationsService);
    private context;
    draft(owner: string, value: unknown, requestId?: string): Promise<{
        requestId: string;
        plan: unknown;
    }>;
    apply(owner: string, value: unknown): Promise<PlanningResult>;
    private saveSprint;
    private taskFields;
    private saveTask;
    private diagram;
}
