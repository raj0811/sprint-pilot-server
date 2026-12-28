import type { AuthenticatedRequest } from '../../auth/authenticated-request.js';
import { PlanningService } from './planning.service.js';
export declare class PlanningController {
    private readonly planning;
    constructor(planning: PlanningService);
    draft(request: AuthenticatedRequest, body: unknown): Promise<{
        requestId: string;
        plan: unknown;
    }>;
    apply(request: AuthenticatedRequest, body: unknown): Promise<import("../../database/schema/planning-run.schema.js").PlanningResult>;
}
