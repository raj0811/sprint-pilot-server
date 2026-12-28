export type PlanLevel = 'project' | 'sprint' | 'task';
export type PlanTarget = {
    level: PlanLevel;
    projectId?: string;
    sprintId?: string;
    taskId?: string;
};
type Diagram = {
    steps: string[];
};
export type SubtaskPlan = {
    title: string;
    description: string;
    startDate?: Date | null;
    endDate?: Date | null;
};
export type TaskPlan = SubtaskPlan & Diagram & {
    subtasks: SubtaskPlan[];
};
type ScheduleUpdate = {
    taskId: string;
    startDate: Date | null;
    endDate: Date | null;
};
export type SprintPlan = Diagram & {
    name: string;
    goal: string;
    startDate: Date;
    endDate: Date;
    tasks: TaskPlan[];
    scheduleUpdates: ScheduleUpdate[];
};
export type ProjectPlan = Diagram & {
    name: string;
    description: string;
    sprints: SprintPlan[];
};
export type Plan = ProjectPlan | SprintPlan | TaskPlan;
export declare const PLAN_SCHEMAS: {
    project: {
        type: string;
        properties: Record<string, unknown>;
        required: string[];
        additionalProperties: boolean;
    };
    sprint: {
        type: string;
        properties: Record<string, unknown>;
        required: string[];
        additionalProperties: boolean;
    };
    task: {
        type: string;
        properties: Record<string, unknown>;
        required: string[];
        additionalProperties: boolean;
    };
};
export declare function planningTarget(value: unknown): PlanTarget;
export declare function checkTaskWindow(task: TaskPlan): void;
export declare function checkDeadlineWindow(tasks: SubtaskPlan[], start?: Date, end?: Date): void;
export declare function readPlan(target: PlanTarget, input: unknown): Plan;
export {};
