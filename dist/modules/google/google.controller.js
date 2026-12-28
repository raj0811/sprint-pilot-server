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
import { Body, Controller, Delete, Get, Param, Post, Req, UseGuards, } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { WorkspaceAccessGuard } from '../../auth/workspace-access.guard.js';
import { GoogleService } from './google.service.js';
let GoogleController = class GoogleController {
    google;
    constructor(google) {
        this.google = google;
    }
    start(body) {
        return this.google.authorize(body.state, body.challenge, false);
    }
    finish(body) {
        return this.google.signIn(body.code, body.verifier);
    }
};
__decorate([
    Post('start'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GoogleController.prototype, "start", null);
__decorate([
    Post('finish'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GoogleController.prototype, "finish", null);
GoogleController = __decorate([
    Controller('google/login'),
    __metadata("design:paramtypes", [GoogleService])
], GoogleController);
export { GoogleController };
let GoogleAppsController = class GoogleAppsController {
    google;
    constructor(google) {
        this.google = google;
    }
    status(request) {
        return this.google.status(request.user.sub);
    }
    start(body) {
        return this.google.authorize(body.state, body.challenge, true);
    }
    finish(request, body) {
        return this.google.connect(request.user.sub, body.code, body.verifier);
    }
    disconnect(request) {
        return this.google.disconnect(request.user.sub);
    }
    files(request) {
        return this.google.files(request.user.sub);
    }
    availability(request) {
        return this.google.availability(request.user.sub);
    }
};
__decorate([
    Get(),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GoogleAppsController.prototype, "status", null);
__decorate([
    Post('start'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GoogleAppsController.prototype, "start", null);
__decorate([
    Post('finish'),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], GoogleAppsController.prototype, "finish", null);
__decorate([
    Delete(),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GoogleAppsController.prototype, "disconnect", null);
__decorate([
    Get('files'),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GoogleAppsController.prototype, "files", null);
__decorate([
    Get('availability'),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GoogleAppsController.prototype, "availability", null);
GoogleAppsController = __decorate([
    Controller('google/apps'),
    UseGuards(JwtAuthGuard),
    __metadata("design:paramtypes", [GoogleService])
], GoogleAppsController);
export { GoogleAppsController };
let GoogleSprintExportController = class GoogleSprintExportController {
    google;
    constructor(google) {
        this.google = google;
    }
    export(request, projectId, sprintId, body) {
        return this.google.exportSprint(request.user.sub, projectId, sprintId, body.format);
    }
};
__decorate([
    Post(),
    __param(0, Req()),
    __param(1, Param('projectId')),
    __param(2, Param('sprintId')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], GoogleSprintExportController.prototype, "export", null);
GoogleSprintExportController = __decorate([
    Controller('projects/:projectId/sprints/:sprintId/google-export'),
    UseGuards(JwtAuthGuard, WorkspaceAccessGuard),
    __metadata("design:paramtypes", [GoogleService])
], GoogleSprintExportController);
export { GoogleSprintExportController };
//# sourceMappingURL=google.controller.js.map