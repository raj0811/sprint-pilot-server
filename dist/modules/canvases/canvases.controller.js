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
import { Body, Controller, Delete, ForbiddenException, Get, HttpCode, Param, Patch, Post, Req, UseGuards, } from '@nestjs/common';
import { workspaceOwner } from '../../auth/authenticated-request.js';
import { AllowProjectEdit, WorkspaceAccessGuard } from '../../auth/workspace-access.guard.js';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { CanvasesService } from './canvases.service.js';
import { CanvasDraftsService } from './canvas-drafts.service.js';
let CanvasesController = class CanvasesController {
    canvases;
    drafts;
    constructor(canvases, drafts) {
        this.canvases = canvases;
        this.drafts = drafts;
    }
    checkEdit(req, scope) {
        if (scope !== 'project' && req.workspace?.role !== 'owner')
            throw new ForbiddenException('Only the project owner can edit sprint and task canvases.');
    }
    draft(req, p, id, body) {
        this.checkEdit(req, p.scope);
        return this.drafts.draft(workspaceOwner(req), p.projectId, p.scope, p.scopeId, id, body);
    }
    remove(req, p, id) {
        return this.canvases.remove(req.user.sub, p.projectId, p.scope, p.scopeId, id);
    }
    list(req, p) {
        return this.canvases.list(workspaceOwner(req), p.projectId, p.scope, p.scopeId);
    }
    create(req, p, body) {
        this.checkEdit(req, p.scope);
        return this.canvases.create(workspaceOwner(req), p.projectId, p.scope, p.scopeId, body);
    }
    get(req, p, id) {
        return this.canvases.get(workspaceOwner(req), p.projectId, p.scope, p.scopeId, id);
    }
    save(req, p, id, body) {
        this.checkEdit(req, p.scope);
        return this.canvases.save(workspaceOwner(req), p.projectId, p.scope, p.scopeId, id, body);
    }
};
__decorate([
    Post(':canvasId/draft'),
    AllowProjectEdit(),
    HttpCode(200),
    __param(0, Req()),
    __param(1, Param()),
    __param(2, Param('canvasId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String, Object]),
    __metadata("design:returntype", void 0)
], CanvasesController.prototype, "draft", null);
__decorate([
    Delete(':canvasId'),
    HttpCode(204),
    __param(0, Req()),
    __param(1, Param()),
    __param(2, Param('canvasId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String]),
    __metadata("design:returntype", void 0)
], CanvasesController.prototype, "remove", null);
__decorate([
    Get(),
    __param(0, Req()),
    __param(1, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], CanvasesController.prototype, "list", null);
__decorate([
    Post(),
    AllowProjectEdit(),
    __param(0, Req()),
    __param(1, Param()),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], CanvasesController.prototype, "create", null);
__decorate([
    Get(':canvasId'),
    __param(0, Req()),
    __param(1, Param()),
    __param(2, Param('canvasId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String]),
    __metadata("design:returntype", void 0)
], CanvasesController.prototype, "get", null);
__decorate([
    Patch(':canvasId'),
    AllowProjectEdit(),
    __param(0, Req()),
    __param(1, Param()),
    __param(2, Param('canvasId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String, Object]),
    __metadata("design:returntype", void 0)
], CanvasesController.prototype, "save", null);
CanvasesController = __decorate([
    Controller('projects/:projectId/canvases/:scope/:scopeId'),
    UseGuards(JwtAuthGuard, WorkspaceAccessGuard),
    __metadata("design:paramtypes", [CanvasesService,
        CanvasDraftsService])
], CanvasesController);
export { CanvasesController };
//# sourceMappingURL=canvases.controller.js.map