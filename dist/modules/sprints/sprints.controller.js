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
import { Body, Controller, Get, Param, Patch, Post, Req, UploadedFile, UseGuards, UseInterceptors, } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { workspaceOwner } from '../../auth/authenticated-request.js';
import { WorkspaceAccessGuard } from '../../auth/workspace-access.guard.js';
import { ImageUploadInterceptor } from '../image-uploads/image-upload.interceptor.js';
import { SprintsService } from './sprints.service.js';
let SprintsController = class SprintsController {
    sprintsService;
    constructor(sprintsService) {
        this.sprintsService = sprintsService;
    }
    listSprints(request, projectId) {
        return this.sprintsService.list(workspaceOwner(request), projectId);
    }
    createSprint(request, projectId, body) {
        return this.sprintsService.create(workspaceOwner(request), projectId, body);
    }
    reorderSprints(request, projectId, body) {
        return this.sprintsService.reorder(workspaceOwner(request), projectId, body);
    }
    assignLeader(request, projectId, sprintId, body) {
        return this.sprintsService.assignLeader(request.user.sub, projectId, sprintId, body);
    }
    updateSprint(request, projectId, sprintId, body) {
        return this.sprintsService.update(workspaceOwner(request), projectId, sprintId, body);
    }
    addImage(request, projectId, sprintId, file) {
        return this.sprintsService.addImage(workspaceOwner(request), projectId, sprintId, file);
    }
};
__decorate([
    Get(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SprintsController.prototype, "listSprints", null);
__decorate([
    Post(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], SprintsController.prototype, "createSprint", null);
__decorate([
    Patch('order'),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], SprintsController.prototype, "reorderSprints", null);
__decorate([
    Patch(':sprintId/leader'),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('sprintId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], SprintsController.prototype, "assignLeader", null);
__decorate([
    Patch(':sprintId'),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('sprintId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], SprintsController.prototype, "updateSprint", null);
__decorate([
    Post(':sprintId/images'),
    UseInterceptors(ImageUploadInterceptor),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('sprintId')),
    __param(3, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], SprintsController.prototype, "addImage", null);
SprintsController = __decorate([
    Controller('projects/:projectId/sprints'),
    UseGuards(JwtAuthGuard, WorkspaceAccessGuard),
    __metadata("design:paramtypes", [SprintsService])
], SprintsController);
export { SprintsController };
//# sourceMappingURL=sprints.controller.js.map