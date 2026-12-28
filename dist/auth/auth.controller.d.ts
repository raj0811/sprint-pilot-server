import type { Request } from 'express';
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
    me(request: Request & {
        user?: {
            sub: string;
            email: string;
        };
    }): {
        id: string;
        email: string;
    };
}
