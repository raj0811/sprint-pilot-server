import type { DatabaseService } from '../../database/database.service.js';
export declare function assignableMember(database: DatabaseService, owner: string, projectId: string, value: unknown): Promise<import("mongoose").Types.ObjectId | null>;
export declare function assignableMembers(database: DatabaseService, owner: string, projectId: string, value: unknown): Promise<import("mongoose").Types.ObjectId[]>;
