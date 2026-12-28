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
import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards, } from '@nestjs/common';
import { workspaceOwner, } from '../../auth/authenticated-request.js';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { WorkspaceAccessGuard, } from '../../auth/workspace-access.guard.js';
import { SprintPlanService } from './sprint-plan.service.js';
let SprintPlanController = class SprintPlanController {
    plan;
    constructor(plan) {
        this.plan = plan;
    }
    get(req, project, sprint) {
        return this.plan.get(workspaceOwner(req), project, sprint, req.user.sub);
    }
    change(req, project, sprint, body) {
        return this.plan.change(workspaceOwner(req), project, sprint, req.user.sub, body);
    }
    rank(req, project, body) {
        return this.plan.rank(workspaceOwner(req), project, body);
    }
    dependency(req, project, task, body) {
        return this.plan.dependency(workspaceOwner(req), project, task, body);
    }
};
__decorate([
    Get('sprints/:sprintId/plan'),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('sprintId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], SprintPlanController.prototype, "get", null);
__decorate([
    Post('sprints/:sprintId/plan'),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('sprintId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], SprintPlanController.prototype, "change", null);
__decorate([
    Post('backlog/rank'),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], SprintPlanController.prototype, "rank", null);
__decorate([
    Patch('tasks/:taskId/dependency'),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('taskId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], SprintPlanController.prototype, "dependency", null);
SprintPlanController = __decorate([
    Controller('projects/:projectId'),
    UseGuards(JwtAuthGuard, WorkspaceAccessGuard),
    __metadata("design:paramtypes", [SprintPlanService])
], SprintPlanController);
export { SprintPlanController };
//# sourceMappingURL=sprint-plan.controller.js.map