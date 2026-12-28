import { ConfigService } from '@nestjs/config';
import { AuthService } from '../../auth/auth.service.js';
import { DatabaseService } from '../../database/database.service.js';
export declare class GoogleService {
    private readonly config;
    private readonly database;
    private readonly auth;
    constructor(config: ConfigService, database: DatabaseService, auth: AuthService);
    private get settings();
    private credentials;
    authorize(state: unknown, challenge: unknown, connect: boolean): {
        url: string;
    };
    signIn(code: unknown, verifier: unknown): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
        accessToken: string;
    }>;
    connect(userId: string, code: unknown, verifier: unknown): Promise<{
        connected: boolean;
    }>;
    status(userId: string): Promise<{
        enabled: boolean;
        email: string;
        drive: boolean;
        calendar: boolean;
    }>;
    disconnect(userId: string): Promise<{
        disconnected: boolean;
        revoked: boolean;
    }>;
    files(userId: string): Promise<{
        id: string;
        name: string;
        mimeType: string;
        url: string;
    }[]>;
    availability(userId: string): Promise<{
        start: string;
        end: string;
    }[]>;
    exportSprint(userId: string, projectId: string, sprintId: string, format: unknown): Promise<{
        id: string;
        name: string;
        mimeType: string;
        url: string;
    }>;
    private exchange;
    private identity;
    private access;
    private token;
    private googleJson;
    private request;
    private read;
    private encrypt;
    private decrypt;
}
