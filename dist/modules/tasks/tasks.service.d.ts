import { DatabaseService } from '../../database/database.service.js';
import { ProjectsService } from '../projects/projects.service.js';
import { ImageUploadsService, type UploadedImage } from '../image-uploads/image-uploads.service.js';
import type { Types } from 'mongoose';
import { type TaskStatusChange } from '../../database/schema/task.schema.js';
import { SlackNotificationsService } from '../slack/slack-notifications.service.js';
export declare class TasksService {
    private readonly databaseService;
    private readonly projectsService;
    private readonly imageUploads;
    private readonly slack;
    constructor(databaseService: DatabaseService, projectsService: ProjectsService, imageUploads: ImageUploadsService, slack: SlackNotificationsService);
    list(ownerId: string, projectId: string): Promise<(import("../../database/schema/task.schema.js").Task & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    create(ownerId: string, projectId: string, body: unknown): Promise<import("mongoose").Document<unknown, {}, import("../../database/schema/task.schema.js").Task, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schema/task.schema.js").Task & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    private createTask;
    update(ownerId: string, projectId: string, taskId: string, body: unknown, actor?: string): Promise<import("../../database/schema/task.schema.js").Task & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }>;
    assign(owner: string, project: string, task: string, value: unknown): Promise<{
        assigneeIds: Types.ObjectId[];
        updatedAt: Date;
        version: number;
        ownerId: Types.ObjectId;
        projectId: Types.ObjectId;
        sprintId?: Types.ObjectId;
        parentTaskId?: Types.ObjectId;
        title: string;
        description: string;
        status: string;
        priority: string;
        order: number;
        comments: import("../../database/schema/task.schema.js").TaskComment[];
        statusHistory: TaskStatusChange[];
        images: import("../../database/schema/attachment.schema.js").ImageAttachment[];
        startDate?: Date;
        endDate?: Date;
        dueDate?: Date;
        estimateHours?: number;
        commitment?: "committed" | "stretch";
        dependencies?: import("../../database/schema/task.schema.js").TaskDependency[];
        _id: Types.ObjectId;
        __v: number;
    }>;
    private statusChange;
    private editableTask;
    addComment(ownerId: string, projectId: string, taskId: string, body: unknown, actorId?: string): Promise<import("../../database/schema/task.schema.js").TaskComment | undefined>;
    addImage(ownerId: string, projectId: string, taskId: string, file?: UploadedImage, actor?: string): Promise<import("../../database/schema/attachment.schema.js").ImageAttachment>;
}
