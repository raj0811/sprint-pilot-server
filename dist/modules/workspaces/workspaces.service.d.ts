import { DatabaseService } from '../../database/database.service.js';
import type { AccessRole } from '../../database/schema/workspace.schema.js';
export declare class WorkspacesService {
    private readonly db;
    constructor(db: DatabaseService);
    assignedProjects(actor: string): Promise<{
        projectId: string;
        workspaceId: string;
        name: string;
    }[]>;
    inviteProject(owner: string, project: string, input: unknown): Promise<{
        token: string;
        expiresAt: Date;
        status: "pending";
    } | {
        status: "added";
    }>;
    list(actor: string): Promise<({
        id: string;
        name: string | undefined;
        role: string;
        projectAccess: Record<string, AccessRole> | undefined;
    } | {
        id: string;
        name: string;
        role: string;
    })[]>;
    roster(owner: string, includeProjectOnly: boolean): Promise<{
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
            projectAccess: Record<string, AccessRole> | undefined;
        }[];
    }>;
    team(owner: string, input: unknown): Promise<{
        id: string;
        name: string;
    }>;
    invite(owner: string, input: unknown): Promise<{
        token: string;
        expiresAt: Date;
    }>;
    join(actor: string, value: unknown): Promise<{
        id: string;
        name: string;
        role: string;
        projectAccess: Record<string, AccessRole> | undefined;
    }>;
    private requireProjects;
    private project;
    updateMember(owner: string, value: unknown): Promise<{
        updated: boolean;
    }>;
}
