import type { ClientSession, Types } from 'mongoose';
import type { DatabaseService } from '../../database/database.service.js';
export declare function lockPlanningProject(database: DatabaseService, ownerId: Types.ObjectId, projectId: Types.ObjectId, session: ClientSession): Promise<void>;
export declare function requireOpenSprint(database: DatabaseService, ownerId: Types.ObjectId, projectId: Types.ObjectId, sprintId: Types.ObjectId, session: ClientSession): Promise<void>;
