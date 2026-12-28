var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ForbiddenException, Injectable, SetMetadata } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { DatabaseService } from '../database/database.service.js';
import { objectId } from '../common/validation/request-fields.js';
const MEMBER_WRITE = Symbol('workspaceMemberWrite');
export const AllowMemberWrite = () => SetMetadata(MEMBER_WRITE, true);
const PROJECT_EDIT = Symbol('projectEdit');
export const AllowProjectEdit = () => SetMetadata(PROJECT_EDIT, true);
let WorkspaceAccessGuard = class WorkspaceAccessGuard {
    database;
    reflector;
    constructor(database, reflector) {
        this.database = database;
        this.reflector = reflector;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const userId = request.user.sub;
        const ownerId = (request.get('X-Workspace-Id') ?? userId).toLowerCase();
        if (ownerId === userId.toLowerCase()) {
            request.workspace = { ownerId, role: 'owner' };
            return true;
        }
        if (!/^[\da-f]{24}$/.test(ownerId))
            throw new ForbiddenException('Invalid workspace.');
        const membership = await this.database.WorkspaceMemberSchema.findOne({
            ownerId: objectId(ownerId), userId: objectId(userId),
        }).lean().exec();
        if (!membership)
            throw new ForbiddenException('You do not have access to this workspace.');
        const projectId = typeof request.params.projectId === 'string' ? request.params.projectId.toLowerCase() : undefined;
        const grants = membership.projectAccess ?? {};
        const access = membership.access ?? 'member';
        const projectRole = projectId && Object.hasOwn(grants, projectId) ? grants[projectId] : undefined;
        const role = access === 'editor' || projectRole === 'editor' ? 'editor' : access === 'project' ? projectRole ?? 'project' : access;
        const list = request.route.path === '/projects';
        const roster = request.route.path === '/workspaces/current';
        if (access === 'project' && ((!projectId && !list && !roster) || (projectId && !projectRole))) {
            throw new ForbiddenException('You do not have access to this project.');
        }
        const read = request.method === 'GET' || request.method === 'HEAD';
        const handler = context.getHandler();
        const edit = projectId && role === 'editor' && this.reflector.get(PROJECT_EDIT, handler);
        const legacyWrite = role === 'member' && this.reflector.get(MEMBER_WRITE, handler);
        if (!read && !edit && !legacyWrite) {
            throw new ForbiddenException('Only the workspace owner can make this change.');
        }
        request.workspace = { ownerId, role, projectIds: access === 'project' ? Object.keys(grants) : undefined };
        return true;
    }
};
WorkspaceAccessGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService, Reflector])
], WorkspaceAccessGuard);
export { WorkspaceAccessGuard };
//# sourceMappingURL=workspace-access.guard.js.map