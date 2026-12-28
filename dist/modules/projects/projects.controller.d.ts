import { type AuthenticatedRequest } from '../../auth/authenticated-request.js';
import type { UploadedImage } from '../image-uploads/image-uploads.service.js';
import { ProjectsService } from './projects.service.js';
export declare class ProjectsController {
    private readonly projectsService;
    constructor(projectsService: ProjectsService);
    list(request: AuthenticatedRequest): Promise<(import("../../database/schema/project.schema.js").Project & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    get(request: AuthenticatedRequest, projectId: string): Promise<import("../../database/schema/project.schema.js").Project & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    create(request: AuthenticatedRequest, body: unknown): Promise<import("mongoose").Document<unknown, {}, import("../../database/schema/project.schema.js").Project, {}, import("mongoose").DefaultSchemaOptions> & import("../../database/schema/project.schema.js").Project & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    update(request: AuthenticatedRequest, projectId: string, body: unknown): Promise<import("../../database/schema/project.schema.js").Project & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    remove(request: AuthenticatedRequest, projectId: string): Promise<void>;
    uploadLogo(request: AuthenticatedRequest, projectId: string, file?: UploadedImage): Promise<import("../../database/schema/attachment.schema.js").ImageAttachment>;
    addLink(request: AuthenticatedRequest, projectId: string, body: unknown): Promise<{
        iconColor?: string | undefined;
        icon?: string | undefined;
        label: string;
        url: string;
        _id: import("mongoose").Types.ObjectId;
    }>;
    updateLink(request: AuthenticatedRequest, projectId: string, linkId: string, body: unknown): Promise<{
        iconColor?: string | undefined;
        icon?: string | undefined;
        label: string;
        url: string;
        _id: import("mongoose").Types.ObjectId;
    }>;
    removeLink(request: AuthenticatedRequest, projectId: string, linkId: string): Promise<void>;
    addFeature(request: AuthenticatedRequest, projectId: string, body: unknown): Promise<import("../../database/schema/project-feature.schema.js").ProjectFeature | undefined>;
    updateFeature(request: AuthenticatedRequest, projectId: string, featureId: string, body: unknown): Promise<import("../../database/schema/project-feature.schema.js").ProjectFeature>;
    addFeatureComment(request: AuthenticatedRequest, projectId: string, featureId: string, body: unknown): Promise<import("../../database/schema/project-feature.schema.js").ProjectFeatureComment | undefined>;
}
