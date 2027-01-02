import type { AuthenticatedRequest } from './authenticated-request.js';
import { AuthService } from './auth.service.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(body: {
        name?: unknown;
        email?: unknown;
        password?: unknown;
    }): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
        accessToken: string;
    }>;
    login(body: {
        email?: unknown;
        password?: unknown;
    }): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
        accessToken: string;
    }>;
    me(request: AuthenticatedRequest): Promise<{
        hasPassword: boolean;
        id: string;
        name: string;
        email: string;
    }>;
    updateProfile(request: AuthenticatedRequest, body: {
        name?: unknown;
    }): Promise<{
        id: string;
        name: string;
        email: string;
    }>;
    changePassword(request: AuthenticatedRequest, body: {
        currentPassword?: unknown;
        newPassword?: unknown;
    }): Promise<void>;
}
