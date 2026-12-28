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
import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Req, UploadedFile, UseGuards, UseInterceptors, } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { workspaceOwner, } from '../../auth/authenticated-request.js';
import { AllowProjectEdit, WorkspaceAccessGuard, } from '../../auth/workspace-access.guard.js';
import { ImageUploadInterceptor } from '../image-uploads/image-upload.interceptor.js';
import { ProjectsService } from './projects.service.js';
let ProjectsController = class ProjectsController {
    projectsService;
    constructor(projectsService) {
        this.projectsService = projectsService;
    }
    list(request) {
        return request.workspace?.projectIds
            ? this.projectsService.list(workspaceOwner(request), request.workspace.projectIds)
            : this.projectsService.list(workspaceOwner(request));
    }
    get(request, projectId) {
        return this.projectsService.get(workspaceOwner(request), projectId);
    }
    create(request, body) {
        return this.projectsService.create(request.user.sub, body);
    }
    update(request, projectId, body) {
        return this.projectsService.update(workspaceOwner(request), projectId, body);
    }
    remove(request, projectId) {
        return this.projectsService.remove(request.user.sub, projectId);
    }
    uploadLogo(request, projectId, file) {
        return this.projectsService.uploadLogo(workspaceOwner(request), projectId, file);
    }
    addLink(request, projectId, body) {
        return this.projectsService.addLink(workspaceOwner(request), projectId, body);
    }
    updateLink(request, projectId, linkId, body) {
        return this.projectsService.updateLink(workspaceOwner(request), projectId, linkId, body);
    }
    removeLink(request, projectId, linkId) {
        return this.projectsService.removeLink(workspaceOwner(request), projectId, linkId);
    }
    addFeature(request, projectId, body) {
        return this.projectsService.addFeature(workspaceOwner(request), projectId, body);
    }
    updateFeature(request, projectId, featureId, body) {
        return this.projectsService.updateFeature(workspaceOwner(request), projectId, featureId, body);
    }
    addFeatureComment(request, projectId, featureId, body) {
        return this.projectsService.addFeatureComment(workspaceOwner(request), projectId, featureId, body, ...(request.workspace?.role === 'editor'
            ? [request.user.sub]
            : []));
    }
};
__decorate([
    Get(),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "list", null);
__decorate([
    Get(':projectId'),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "get", null);
__decorate([
    Post(),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "create", null);
__decorate([
    Patch(':projectId'),
    AllowProjectEdit(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "update", null);
__decorate([
    Delete(':projectId'),
    HttpCode(204),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "remove", null);
__decorate([
    Post(':projectId/logo'),
    AllowProjectEdit(),
    UseInterceptors(ImageUploadInterceptor),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "uploadLogo", null);
__decorate([
    Post(':projectId/links'),
    AllowProjectEdit(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "addLink", null);
__decorate([
    Patch(':projectId/links/:linkId'),
    AllowProjectEdit(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('linkId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "updateLink", null);
__decorate([
    Delete(':projectId/links/:linkId'),
    AllowProjectEdit(),
    HttpCode(204),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('linkId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "removeLink", null);
__decorate([
    Post(':projectId/features'),
    AllowProjectEdit(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "addFeature", null);
__decorate([
    Patch(':projectId/features/:featureId'),
    AllowProjectEdit(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('featureId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "updateFeature", null);
__decorate([
    Post(':projectId/features/:featureId/comments'),
    AllowProjectEdit(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('featureId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], ProjectsController.prototype, "addFeatureComment", null);
ProjectsController = __decorate([
    Controller('projects'),
    UseGuards(JwtAuthGuard, WorkspaceAccessGuard),
    __metadata("design:paramtypes", [ProjectsService])
], ProjectsController);
export { ProjectsController };
//# sourceMappingURL=projects.controller.js.map