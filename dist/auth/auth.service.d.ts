import { ConfigService } from '@nestjs/config';
import { DatabaseService } from '../database/database.service.js';
type JwtClaims = {
    sub: string;
    email: string;
    iat: number;
    exp: number;
};
export declare class AuthService {
    private readonly databaseService;
    private readonly jwtSecret;
    constructor(databaseService: DatabaseService, config: ConfigService);
    register(name: string, email: string, password: string): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
        accessToken: string;
    }>;
    login(email: string, password: string): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
        accessToken: string;
    }>;
    loginWithGoogle(subject: string, email: string, name: string): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
        };
        accessToken: string;
    }>;
    profile(userId: string): Promise<{
        hasPassword: boolean;
        id: string;
        name: string;
        email: string;
    }>;
    updateName(userId: string, name: string): Promise<{
        id: string;
        name: string;
        email: string;
    }>;
    changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void>;
    verifyToken(token: string): JwtClaims;
    private hashPassword;
    private verifyPassword;
    private signToken;
    private signature;
    private publicUser;
}
export {};
