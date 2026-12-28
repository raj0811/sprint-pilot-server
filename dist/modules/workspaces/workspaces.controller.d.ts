import { type AuthenticatedRequest } from '../../auth/authenticated-request.js';
import { WorkspacesService } from './workspaces.service.js';
export declare class WorkspacesController {
    private readonly workspaces;
    constructor(workspaces: WorkspacesService);
    list(req: AuthenticatedRequest): Promise<({
        id: string;
        name: string | undefined;
        role: string;
        projectAccess: Record<string, import("../../database/schema/workspace.schema.js").AccessRole> | undefined;
    } | {
        id: string;
        name: string;
        role: string;
    })[]>;
    roster(req: AuthenticatedRequest): Promise<{
        teams: {
            id: string;
            name: string;
        }[];
        members: {
            id: string;
            name: string;
            email: string;
            role: string;
            teamIds: string[];
            projectAccess: Record<string, import("../../database/schema/workspace.schema.js").AccessRole> | undefined;
        }[];
    }> | {
        members: never[];
        teams: never[];
    };
    team(req: AuthenticatedRequest, body: unknown): Promise<{
        id: string;
        name: string;
    }>;
    invite(req: AuthenticatedRequest, body: unknown): Promise<{
        token: string;
        expiresAt: Date;
    }>;
    member(req: AuthenticatedRequest, body: unknown): Promise<{
        updated: boolean;
    }>;
    join(req: AuthenticatedRequest, body: unknown): Promise<{
        id: string;
        name: string;
        role: string;
        projectAccess: Record<string, import("../../database/schema/workspace.schema.js").AccessRole> | undefined;
    }>;
}
