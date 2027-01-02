import { type AppKind } from '../../database/schema/app-item.schema.js';
import { DatabaseService } from '../../database/database.service.js';
export declare const ITEM_LIMITS: Record<AppKind, number>;
export declare class AppsService {
    private readonly database;
    constructor(database: DatabaseService);
    list(userId: string, kind: string): Promise<(import("../../database/schema/app-item.schema.js").AppItem & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    get(userId: string, kind: string, id: string): Promise<import("../../database/schema/app-item.schema.js").AppItem & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    create(userId: string, kind: string, body: unknown): Promise<{
        kind: AppKind;
        title: string;
        data: Record<string, unknown>;
        revision: number;
        _id: import("mongoose").Types.ObjectId;
        __v: number;
    }>;
    update(userId: string, kind: string, id: string, body: unknown): Promise<import("../../database/schema/app-item.schema.js").AppItem & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    remove(userId: string, kind: string, id: string): Promise<void>;
    private scope;
}
