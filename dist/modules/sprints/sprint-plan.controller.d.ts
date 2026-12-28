import { type AuthenticatedRequest } from '../../auth/authenticated-request.js';
import { SprintPlanService } from './sprint-plan.service.js';
export declare class SprintPlanController {
    private readonly plan;
    constructor(plan: SprintPlanService);
    get(req: AuthenticatedRequest, project: string, sprint: string): Promise<{
        canManage: boolean;
        baseline: import("../../database/schema/sprint.schema.js").SprintBaseline | null;
        closure: import("../../database/schema/sprint.schema.js").SprintClosure | null;
        events: import("../../database/schema/sprint.schema.js").SprintScopeEvent[];
        changes: {
            added: import("../../database/schema/sprint.schema.js").SprintScopeRecord[];
            removed: import("../../database/schema/sprint.schema.js").SprintScopeRecord[];
            estimates: {
                id: string;
                title: string;
                before: number | null;
                after: number | null;
            }[];
            commitments: {
                id: string;
                title: string;
                before: "committed" | "stretch";
                after: "committed" | "stretch";
            }[];
        } | null;
        capacity: {
            people: {
                committed: number;
                stretch: number;
                userId: string;
                hours: number | null;
                role: string | undefined;
            }[];
            roles: {
                name: string;
                hours: number;
                committed: number;
                stretch: number;
            }[];
            unestimated: string[];
            unassigned: string[];
            overloaded: string[];
            stretchOverload: string[];
            missingAvailability: string[];
        };
        blockers: {
            dependentId: string;
            impactedIds: string[];
            taskId: string;
            resolverId: string;
            nextAction: string;
        }[];
    }>;
    change(req: AuthenticatedRequest, project: string, sprint: string, body: unknown): Promise<{
        canManage: boolean;
        baseline: import("../../database/schema/sprint.schema.js").SprintBaseline | null;
        closure: import("../../database/schema/sprint.schema.js").SprintClosure | null;
        events: import("../../database/schema/sprint.schema.js").SprintScopeEvent[];
        changes: {
            added: import("../../database/schema/sprint.schema.js").SprintScopeRecord[];
            removed: import("../../database/schema/sprint.schema.js").SprintScopeRecord[];
            estimates: {
                id: string;
                title: string;
                before: number | null;
                after: number | null;
            }[];
            commitments: {
                id: string;
                title: string;
                before: "committed" | "stretch";
                after: "committed" | "stretch";
            }[];
        } | null;
        capacity: {
            people: {
                committed: number;
                stretch: number;
                userId: string;
                hours: number | null;
                role: string | undefined;
            }[];
            roles: {
                name: string;
                hours: number;
                committed: number;
                stretch: number;
            }[];
            unestimated: string[];
            unassigned: string[];
            overloaded: string[];
            stretchOverload: string[];
            missingAvailability: string[];
        };
        blockers: {
            dependentId: string;
            impactedIds: string[];
            taskId: string;
            resolverId: string;
            nextAction: string;
        }[];
    } | {
        option: {
            readonly kind: "defer";
            readonly taskId: string;
            readonly status: string;
            readonly retainedHours?: undefined;
            readonly retainedTitle?: undefined;
            readonly deferredTitle?: undefined;
            readonly deferredHours?: undefined;
            readonly userId?: undefined;
        } | {
            readonly kind: "split";
            readonly taskId: string;
            readonly status: string;
            readonly retainedHours: number;
            readonly retainedTitle: string;
            readonly deferredTitle: string;
            readonly deferredHours: number;
            readonly userId?: undefined;
        } | {
            readonly kind: "reassign";
            readonly taskId: string;
            readonly status: "review";
            readonly userId: string;
            readonly retainedHours?: undefined;
            readonly retainedTitle?: undefined;
            readonly deferredTitle?: undefined;
            readonly deferredHours?: undefined;
        };
        revision: string;
        goal: string;
        taskTitle: string;
        assumption: string;
        impactedIds: string[];
        before: {
            people: {
                committed: number;
                stretch: number;
                userId: string;
                hours: number | null;
                role: string | undefined;
            }[];
            roles: {
                name: string;
                hours: number;
                committed: number;
                stretch: number;
            }[];
            unestimated: string[];
            unassigned: string[];
            overloaded: string[];
            stretchOverload: string[];
            missingAvailability: string[];
        };
        after: {
            people: {
                committed: number;
                stretch: number;
                userId: string;
                hours: number | null;
                role: string | undefined;
            }[];
            roles: {
                name: string;
                hours: number;
                committed: number;
                stretch: number;
            }[];
            unestimated: string[];
            unassigned: string[];
            overloaded: string[];
            stretchOverload: string[];
            missingAvailability: string[];
        };
    }>;
    rank(req: AuthenticatedRequest, project: string, body: unknown): Promise<{
        ranked: boolean;
    }>;
    dependency(req: AuthenticatedRequest, project: string, task: string, body: unknown): Promise<{
        dependencies: {
            taskId: string;
            resolverId: string;
            nextAction: string;
        }[];
    }>;
}
