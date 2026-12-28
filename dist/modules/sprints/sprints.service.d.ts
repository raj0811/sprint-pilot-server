import { DatabaseService } from '../../database/database.service.js';
import { ProjectsService } from '../projects/projects.service.js';
import { ImageUploadsService, type UploadedImage } from '../image-uploads/image-uploads.service.js';
import { SlackNotificationsService } from '../slack/slack-notifications.service.js';
export declare class SprintsService {
    private readonly databaseService;
    private readonly projectsService;
    private readonly imageUploads;
    private readonly slack;
    constructor(databaseService: DatabaseService, projectsService: ProjectsService, imageUploads: ImageUploadsService, slack: SlackNotificationsService);
    list(ownerId: string, projectId: string): Promise<(import("../../database/schema/sprint.schema.js").Sprint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    create(ownerId: string, projectId: string, body: unknown): Promise<import("mongoose").Document<unknown, {}, import("../../database/schema/sprint.schema.js").Sprint, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schema/sprint.schema.js").Sprint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    update(ownerId: string, projectId: string, sprintId: string, body: unknown): Promise<import("../../database/schema/sprint.schema.js").Sprint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    reorder(ownerId: string, projectId: string, body: unknown): Promise<(import("../../database/schema/sprint.schema.js").Sprint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    assignLeader(owner: string, project: string, sprint: string, body: unknown): Promise<import("../../database/schema/sprint.schema.js").Sprint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    addImage(ownerId: string, projectId: string, sprintId: string, file?: UploadedImage): Promise<import("../../database/schema/attachment.schema.js").ImageAttachment>;
}
