import type { SprintScopeRecord } from '../../database/schema/sprint.schema.js';
export type PlanTask = SprintScopeRecord & {
    sprintId: string | null;
    parentId: string | null;
    assignees: string[];
    order: number;
    dependencies: {
        taskId: string;
        resolverId: string;
        nextAction: string;
    }[];
};
export declare function scopeOf(tasks: PlanTask[]): SprintScopeRecord[];
export declare function scopeChanges(baseline: SprintScopeRecord[], current: SprintScopeRecord[]): {
    added: SprintScopeRecord[];
    removed: SprintScopeRecord[];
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
};
export declare function capacityCheck(tasks: PlanTask[], availability: {
    userId: string;
    hours: number;
    role?: string;
}[]): {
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
export declare function validateDependency(tasks: PlanTask[], dependentId: string, prerequisiteId: string): void;
export declare function blockerImpact(tasks: PlanTask[]): {
    dependentId: string;
    impactedIds: string[];
    taskId: string;
    resolverId: string;
    nextAction: string;
}[];
