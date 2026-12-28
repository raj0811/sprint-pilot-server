import { type AuthenticatedRequest } from '../../auth/authenticated-request.js';
import type { UploadedImage } from '../image-uploads/image-uploads.service.js';
import { SprintsService } from './sprints.service.js';
export declare class SprintsController {
    private readonly sprintsService;
    constructor(sprintsService: SprintsService);
    listSprints(request: AuthenticatedRequest, projectId: string): Promise<(import("../../database/schema/sprint.schema.js").Sprint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    createSprint(request: AuthenticatedRequest, projectId: string, body: unknown): Promise<import("mongoose").Document<unknown, {}, import("../../database/schema/sprint.schema.js").Sprint, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schema/sprint.schema.js").Sprint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    reorderSprints(request: AuthenticatedRequest, projectId: string, body: unknown): Promise<(import("../../database/schema/sprint.schema.js").Sprint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    assignLeader(request: AuthenticatedRequest, projectId: string, sprintId: string, body: unknown): Promise<import("../../database/schema/sprint.schema.js").Sprint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    updateSprint(request: AuthenticatedRequest, projectId: string, sprintId: string, body: unknown): Promise<import("../../database/schema/sprint.schema.js").Sprint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    addImage(request: AuthenticatedRequest, projectId: string, sprintId: string, file?: UploadedImage): Promise<import("../../database/schema/attachment.schema.js").ImageAttachment>;
}
