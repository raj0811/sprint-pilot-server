import type { AuthenticatedRequest } from '../../auth/authenticated-request.js';
import { GoogleService } from './google.service.js';
type AuthorizationStart = {
    state?: unknown;
    challenge?: unknown;
};
type AuthorizationFinish = {
    code?: unknown;
    verifier?: unknown;
};
export declare class GoogleController {
    private readonly google;
    constructor(google: GoogleService);
    start(body: AuthorizationStart): {
        url: string;
    };
    finish(body: AuthorizationFinish): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
        accessToken: string;
    }>;
}
export declare class GoogleAppsController {
    private readonly google;
    constructor(google: GoogleService);
    status(request: AuthenticatedRequest): Promise<{
        enabled: boolean;
        email: string;
        drive: boolean;
        calendar: boolean;
    }>;
    start(body: AuthorizationStart): {
        url: string;
    };
    finish(request: AuthenticatedRequest, body: AuthorizationFinish): Promise<{
        connected: boolean;
    }>;
    disconnect(request: AuthenticatedRequest): Promise<{
        disconnected: boolean;
        revoked: boolean;
    }>;
    files(request: AuthenticatedRequest): Promise<{
        id: string;
        name: string;
        mimeType: string;
        url: string;
    }[]>;
    availability(request: AuthenticatedRequest): Promise<{
        start: string;
        end: string;
    }[]>;
}
export declare class GoogleSprintExportController {
    private readonly google;
    constructor(google: GoogleService);
    export(request: AuthenticatedRequest, projectId: string, sprintId: string, body: {
        format?: unknown;
    }): Promise<{
        id: string;
        name: string;
        mimeType: string;
        url: string;
    }>;
}
export {};
