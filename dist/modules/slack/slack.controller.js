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
import { Body, Controller, Delete, ForbiddenException, Get, HttpCode, Param, Patch, Post, Query, Req, UseGuards, } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { WorkspaceAccessGuard } from '../../auth/workspace-access.guard.js';
import { SlackService } from './slack.service.js';
let ProjectSlackController = class ProjectSlackController {
    slack;
    constructor(slack) {
        this.slack = slack;
    }
    status(req, project) {
        this.requireOwner(req);
        return this.slack.status(req.user.sub, project);
    }
    channels(req, project, cursor) {
        this.requireOwner(req);
        return this.slack.channels(req.user.sub, project, cursor);
    }
    testDelivery(req, project) {
        this.requireOwner(req);
        const requestId = req.res?.getHeader('X-Request-Id');
        return this.slack.testDelivery(req.user.sub, project, typeof requestId === 'string' ? requestId : undefined);
    }
    authorize(req, project) {
        return this.slack.authorize(req.user.sub, project);
    }
    save(req, project, body) {
        return this.slack.save(req.user.sub, project, body);
    }
    disconnect(req, project) {
        return this.slack.disconnect(req.user.sub, project);
    }
    requireOwner(req) {
        if (req.workspace?.ownerId !== req.user.sub)
            throw new ForbiddenException('Only the workspace owner can manage Slack.');
    }
};
__decorate([
    Get(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ProjectSlackController.prototype, "status", null);
__decorate([
    Get('channels'),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Query('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ProjectSlackController.prototype, "channels", null);
__decorate([
    Post('test'),
    HttpCode(200),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ProjectSlackController.prototype, "testDelivery", null);
__decorate([
    Post('authorize'),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ProjectSlackController.prototype, "authorize", null);
__decorate([
    Patch(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ProjectSlackController.prototype, "save", null);
__decorate([
    Delete(),
    HttpCode(204),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ProjectSlackController.prototype, "disconnect", null);
ProjectSlackController = __decorate([
    Controller('projects/:projectId/slack'),
    UseGuards(JwtAuthGuard, WorkspaceAccessGuard),
    __metadata("design:paramtypes", [SlackService])
], ProjectSlackController);
export { ProjectSlackController };
let SlackOAuthController = class SlackOAuthController {
    slack;
    constructor(slack) {
        this.slack = slack;
    }
    complete(req, body) {
        return this.slack.complete(req.user.sub, body);
    }
};
__decorate([
    Post('callback'),
    HttpCode(200),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], SlackOAuthController.prototype, "complete", null);
SlackOAuthController = __decorate([
    Controller('slack'),
    UseGuards(JwtAuthGuard),
    __metadata("design:paramtypes", [SlackService])
], SlackOAuthController);
export { SlackOAuthController };
//# sourceMappingURL=slack.controller.js.map