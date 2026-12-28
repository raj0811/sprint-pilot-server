import { Types } from 'mongoose';
import { DatabaseService } from '../../database/database.service.js';
import { ImageUploadsService, type UploadedImage } from '../image-uploads/image-uploads.service.js';
export declare class ProjectsService {
    private readonly databaseService;
    private readonly imageUploads;
    constructor(databaseService: DatabaseService, imageUploads: ImageUploadsService);
    list(ownerId: string, projectIds?: string[]): Promise<(import("../../database/schema/project.schema.js").Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    get(ownerId: string, projectId: string): Promise<import("../../database/schema/project.schema.js").Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }>;
    create(ownerId: string, body: unknown): Promise<import("mongoose").Document<unknown, {}, import("../../database/schema/project.schema.js").Project, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schema/project.schema.js").Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    update(ownerId: string, projectId: string, body: unknown): Promise<import("../../database/schema/project.schema.js").Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }>;
    remove(ownerId: string, projectId: string): Promise<void>;
    uploadLogo(ownerId: string, projectId: string, file?: UploadedImage): Promise<import("../../database/schema/attachment.schema.js").ImageAttachment>;
    private linkFields;
    addLink(ownerId: string, projectId: string, body: unknown): Promise<{
        iconColor?: string | undefined;
        icon?: string | undefined;
        label: string;
        url: string;
        _id: Types.ObjectId;
    }>;
    updateLink(ownerId: string, projectId: string, linkId: string, body: unknown): Promise<{
        iconColor?: string | undefined;
        icon?: string | undefined;
        label: string;
        url: string;
        _id: Types.ObjectId;
    }>;
    removeLink(ownerId: string, projectId: string, linkId: string): Promise<void>;
    addFeature(ownerId: string, projectId: string, body: unknown): Promise<import("../../database/schema/project-feature.schema.js").ProjectFeature | undefined>;
    updateFeature(ownerId: string, projectId: string, featureId: string, body: unknown): Promise<import("../../database/schema/project-feature.schema.js").ProjectFeature>;
    addFeatureComment(ownerId: string, projectId: string, featureId: string, body: unknown, actorId?: string): Promise<import("../../database/schema/project-feature.schema.js").ProjectFeatureComment | undefined>;
    getSprintOrder(ownerId: Types.ObjectId, projectId: Types.ObjectId): Promise<Types.ObjectId[] | undefined>;
    saveSprintOrder(ownerId: Types.ObjectId, projectId: Types.ObjectId, order: Types.ObjectId[]): Promise<void>;
    requireProject(ownerId: string, projectId: string): Promise<Types.ObjectId>;
}
