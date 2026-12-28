import { type AuthenticatedRequest } from '../../auth/authenticated-request.js';
import type { UploadedImage } from '../image-uploads/image-uploads.service.js';
import { TasksService } from './tasks.service.js';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    listTasks(request: AuthenticatedRequest, projectId: string): Promise<(import("../../database/schema/task.schema.js").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    createTask(request: AuthenticatedRequest, projectId: string, body: unknown): Promise<import("mongoose").Document<unknown, {}, import("../../database/schema/task.schema.js").Task, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schema/task.schema.js").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    assign(request: AuthenticatedRequest, projectId: string, taskId: string, body: unknown): Promise<{
        assigneeIds: import("mongoose").Types.ObjectId[];
        updatedAt: Date;
        version: number;
        ownerId: import("mongoose").Types.ObjectId;
        projectId: import("mongoose").Types.ObjectId;
        sprintId?: import("mongoose").Types.ObjectId;
        parentTaskId?: import("mongoose").Types.ObjectId;
        title: string;
        description: string;
        status: string;
        priority: string;
        order: number;
        comments: import("../../database/schema/task.schema.js").TaskComment[];
        statusHistory: import("../../database/schema/task.schema.js").TaskStatusChange[];
        images: import("../../database/schema/attachment.schema.js").ImageAttachment[];
        startDate?: Date;
        endDate?: Date;
        dueDate?: Date;
        estimateHours?: number;
        commitment?: "committed" | "stretch";
        dependencies?: import("../../database/schema/task.schema.js").TaskDependency[];
        _id: import("mongoose").Types.ObjectId;
        __v: number;
    }>;
    updateTask(request: AuthenticatedRequest, projectId: string, taskId: string, body: unknown): Promise<import("../../database/schema/task.schema.js").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    addComment(request: AuthenticatedRequest, projectId: string, taskId: string, body: unknown): Promise<import("../../database/schema/task.schema.js").TaskComment | undefined>;
    addImage(request: AuthenticatedRequest, projectId: string, taskId: string, file?: UploadedImage): Promise<import("../../database/schema/attachment.schema.js").ImageAttachment>;
}
