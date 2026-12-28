export declare function validateEnvironment(environment: Record<string, unknown>): {
    MONGODB_URI: string;
    JWT_SECRET: string;
    PORT: number;
    CORS_ORIGINS: string[];
};
