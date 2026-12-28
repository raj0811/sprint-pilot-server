import { DatabaseService } from '../../database/database.service.js';
import { ProjectsService } from '../projects/projects.service.js';
export declare class CanvasesService {
    private readonly database;
    private readonly projects;
    constructor(database: DatabaseService, projects: ProjectsService);
    private parent;
    list(userId: string, project: string, scope: string, id: string): Promise<(import("../../database/schema/canvas.schema.js").Canvas & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    create(userId: string, project: string, scope: string, id: string, body: unknown): Promise<{
        _id: import("mongoose").Types.ObjectId;
        title: string;
        elements: import("../../database/schema/canvas.schema.js").CanvasElement[];
        revision: number;
    }>;
    get(userId: string, project: string, scope: string, id: string, canvasId: string): Promise<import("../../database/schema/canvas.schema.js").Canvas & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    save(userId: string, project: string, scope: string, id: string, canvasId: string, body: unknown): Promise<import("../../database/schema/canvas.schema.js").Canvas & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    remove(userId: string, project: string, scope: string, id: string, canvasId: string): Promise<void>;
}
