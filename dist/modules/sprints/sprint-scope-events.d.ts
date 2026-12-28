import type { ClientSession, Types } from 'mongoose';
import type { DatabaseService } from '../../database/database.service.js';
import type { SprintScopeEvent } from '../../database/schema/sprint.schema.js';
type Scope = {
    ownerId: Types.ObjectId;
    projectId: Types.ObjectId;
};
type ScopeEvent = Omit<SprintScopeEvent, 'at'>;
export declare function recordScopeEvents(database: DatabaseService, scope: Scope, sprintId: Types.ObjectId | undefined, events: ScopeEvent[], session: ClientSession): Promise<void>;
export declare function scopeEdits(item: {
    id: string;
    title: string;
    estimateHours?: number | null;
    commitment?: string;
}, estimate: number | null | undefined, commitment: string | undefined): ScopeEvent[];
export {};
