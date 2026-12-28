import type { AuthenticatedRequest } from '../../auth/authenticated-request.js';
import { WorkspacesService } from './workspaces.service.js';
export declare class ProjectInvitesController {
    private readonly workspaces;
    constructor(workspaces: WorkspacesService);
    assigned(request: AuthenticatedRequest): Promise<{
        projectId: string;
        workspaceId: string;
        name: string;
    }[]>;
    invite(request: AuthenticatedRequest, projectId: string, body: unknown): Promise<{
        token: string;
        expiresAt: Date;
        status: "pending";
    } | {
        status: "added";
    }>;
}
