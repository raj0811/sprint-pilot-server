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
import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { workspaceOwner } from '../../auth/authenticated-request.js';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { WorkspaceAccessGuard } from '../../auth/workspace-access.guard.js';
import { WorkspacesService } from './workspaces.service.js';
let WorkspacesController = class WorkspacesController {
    workspaces;
    constructor(workspaces) {
        this.workspaces = workspaces;
    }
    list(req) { return this.workspaces.list(req.user.sub); }
    roster(req) { return req.workspace?.role === 'project' ? { members: [], teams: [] } : this.workspaces.roster(workspaceOwner(req), req.workspace?.role === 'owner'); }
    team(req, body) { return this.workspaces.team(req.user.sub, body); }
    invite(req, body) { return this.workspaces.invite(req.user.sub, body); }
    member(req, body) { return this.workspaces.updateMember(req.user.sub, body); }
    join(req, body) { return this.workspaces.join(req.user.sub, body); }
};
__decorate([
    Get(),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WorkspacesController.prototype, "list", null);
__decorate([
    Get('current'),
    UseGuards(WorkspaceAccessGuard),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WorkspacesController.prototype, "roster", null);
__decorate([
    Post('teams'),
    UseGuards(WorkspaceAccessGuard),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], WorkspacesController.prototype, "team", null);
__decorate([
    Post('invites'),
    UseGuards(WorkspaceAccessGuard),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], WorkspacesController.prototype, "invite", null);
__decorate([
    Post('members'),
    UseGuards(WorkspaceAccessGuard),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], WorkspacesController.prototype, "member", null);
__decorate([
    Post('join'),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], WorkspacesController.prototype, "join", null);
WorkspacesController = __decorate([
    Controller('workspaces'),
    UseGuards(JwtAuthGuard),
    __metadata("design:paramtypes", [WorkspacesService])
], WorkspacesController);
export { WorkspacesController };
//# sourceMappingURL=workspaces.controller.js.map