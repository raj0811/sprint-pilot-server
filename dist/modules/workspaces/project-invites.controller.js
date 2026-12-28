var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Header, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { WorkspaceAccessGuard } from '../../auth/workspace-access.guard.js';
import { WorkspacesService } from './workspaces.service.js';
let ProjectInvitesController = class ProjectInvitesController {
    workspaces;
    constructor(workspaces) {
        this.workspaces = workspaces;
    }
    assigned(request) {
        return this.workspaces.assignedProjects(request.user.sub);
    }
    invite(request, projectId, body) {
        return this.workspaces.inviteProject(request.user.sub, projectId, body);
    }
};
__decorate([
    Get('assigned-projects'),
    Header('Cache-Control', 'no-store'),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProjectInvitesController.prototype, "assigned", null);
__decorate([
    Post('projects/:projectId/invites'),
    UseGuards(WorkspaceAccessGuard),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ProjectInvitesController.prototype, "invite", null);
ProjectInvitesController = __decorate([
    Controller('api/v1'),
    UseGuards(JwtAuthGuard),
    __metadata("design:paramtypes", [WorkspacesService])
], ProjectInvitesController);
export { ProjectInvitesController };
//# sourceMappingURL=project-invites.controller.js.map