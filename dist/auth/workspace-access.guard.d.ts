import { type CanActivate, type ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { DatabaseService } from '../database/database.service.js';
declare const MEMBER_WRITE: unique symbol;
export declare const AllowMemberWrite: () => import("@nestjs/common").CustomDecorator<typeof MEMBER_WRITE>;
declare const PROJECT_EDIT: unique symbol;
export declare const AllowProjectEdit: () => import("@nestjs/common").CustomDecorator<typeof PROJECT_EDIT>;
export declare class WorkspaceAccessGuard implements CanActivate {
    private readonly database;
    private readonly reflector;
    constructor(database: DatabaseService, reflector: Reflector);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
export {};
