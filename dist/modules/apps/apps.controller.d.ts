import type { AuthenticatedRequest } from '../../auth/authenticated-request.js';
import { AppsService } from './apps.service.js';
export declare class AppsController {
    private readonly apps;
    constructor(apps: AppsService);
    list(req: AuthenticatedRequest, kind: string): Promise<(import("../../database/schema/app-item.schema.js").AppItem & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    create(req: AuthenticatedRequest, kind: string, body: unknown): Promise<{
        kind: import("../../database/schema/app-item.schema.js").AppKind;
        title: string;
        data: Record<string, unknown>;
        revision: number;
        _id: import("mongoose").Types.ObjectId;
        __v: number;
    }>;
    get(req: AuthenticatedRequest, kind: string, id: string): Promise<import("../../database/schema/app-item.schema.js").AppItem & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    update(req: AuthenticatedRequest, kind: string, id: string, body: unknown): Promise<import("../../database/schema/app-item.schema.js").AppItem & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    remove(req: AuthenticatedRequest, kind: string, id: string): Promise<void>;
}
