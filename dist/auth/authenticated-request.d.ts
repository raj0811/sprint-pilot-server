import type { Request } from 'express';
import type { WorkspaceRole } from '../database/schema/workspace.schema.js';
export type AuthenticatedRequest = Request & {
    user: {
        sub: string;
        email?: string;
    };
    workspace?: {
        ownerId: string;
        role: WorkspaceRole;
        projectIds?: string[];
    };
};
export declare function workspaceOwner(request: AuthenticatedRequest): string;
