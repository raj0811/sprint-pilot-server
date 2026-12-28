import { type AuthenticatedRequest } from '../../auth/authenticated-request.js';
import { CanvasesService } from './canvases.service.js';
import { CanvasDraftsService } from './canvas-drafts.service.js';
type CanvasParams = {
    projectId: string;
    scope: string;
    scopeId: string;
};
export declare class CanvasesController {
    private readonly canvases;
    private readonly drafts;
    constructor(canvases: CanvasesService, drafts: CanvasDraftsService);
    private checkEdit;
    draft(req: AuthenticatedRequest, p: CanvasParams, id: string, body: unknown): Promise<{
        skeleton: Record<string, unknown>[];
        shapes: number;
        arrows: number;
    }>;
    remove(req: AuthenticatedRequest, p: CanvasParams, id: string): Promise<void>;
    list(req: AuthenticatedRequest, p: CanvasParams): Promise<(import("../../database/schema/canvas.schema.js").Canvas & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    create(req: AuthenticatedRequest, p: CanvasParams, body: unknown): Promise<{
        _id: import("mongoose").Types.ObjectId;
        title: string;
        elements: import("../../database/schema/canvas.schema.js").CanvasElement[];
        revision: number;
    }>;
    get(req: AuthenticatedRequest, p: CanvasParams, id: string): Promise<import("../../database/schema/canvas.schema.js").Canvas & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    save(req: AuthenticatedRequest, p: CanvasParams, id: string, body: unknown): Promise<import("../../database/schema/canvas.schema.js").Canvas & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
export {};
