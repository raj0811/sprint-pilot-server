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
import { AllowMemberWrite, AllowProjectEdit, WorkspaceAccessGuard } from '../../auth/workspace-access.guard.js';
import { ImageUploadInterceptor } from '../image-uploads/image-upload.interceptor.js';
import { TasksService } from './tasks.service.js';
let TasksController = class TasksController {
    tasksService;
    constructor(tasksService) {
        this.tasksService = tasksService;
    }
    listTasks(request, projectId) {
        return this.tasksService.list(workspaceOwner(request), projectId);
    }
    createTask(request, projectId, body) {
        return this.tasksService.create(workspaceOwner(request), projectId, body);
    }
    assign(request, projectId, taskId, body) {
        return this.tasksService.assign(request.user.sub, projectId, taskId, body);
    }
    updateTask(request, projectId, taskId, body) {
        return this.tasksService.update(workspaceOwner(request), projectId, taskId, body, request.user.sub);
    }
    addComment(request, projectId, taskId, body) {
        return this.tasksService.addComment(workspaceOwner(request), projectId, taskId, body, request.user.sub);
    }
    addImage(request, projectId, taskId, file) {
        return this.tasksService.addImage(workspaceOwner(request), projectId, taskId, file, request.user.sub);
    }
};
__decorate([
    Get(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], TasksController.prototype, "listTasks", null);
__decorate([
    Post(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], TasksController.prototype, "createTask", null);
__decorate([
    Patch(':taskId/assignee'),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('taskId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], TasksController.prototype, "assign", null);
__decorate([
    Patch(':taskId'),
    AllowProjectEdit(),
    AllowMemberWrite(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('taskId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], TasksController.prototype, "updateTask", null);
__decorate([
    Post(':taskId/comments'),
    AllowProjectEdit(),
    AllowMemberWrite(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('taskId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], TasksController.prototype, "addComment", null);
__decorate([
    Post(':taskId/images'),
    AllowProjectEdit(),
    AllowMemberWrite(),
    UseInterceptors(ImageUploadInterceptor),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('taskId')),
    __param(3, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], TasksController.prototype, "addImage", null);
TasksController = __decorate([
    Controller('projects/:projectId/tasks'),
    UseGuards(JwtAuthGuard, WorkspaceAccessGuard),
    __metadata("design:paramtypes", [TasksService])
], TasksController);
export { TasksController };
//# sourceMappingURL=tasks.controller.js.map