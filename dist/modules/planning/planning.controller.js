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
import { Body, Controller, HttpCode, Post, Req, UseGuards, } from '@nestjs/common';
import { WorkspaceAccessGuard } from '../../auth/workspace-access.guard.js';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { PlanningService } from './planning.service.js';
let PlanningController = class PlanningController {
    planning;
    constructor(planning) {
        this.planning = planning;
    }
    draft(request, body) {
        const requestId = request.res?.getHeader('X-Request-Id');
        return this.planning.draft(request.user.sub, body, typeof requestId === 'string' ? requestId : undefined);
    }
    apply(request, body) {
        return this.planning.apply(request.user.sub, body);
    }
};
__decorate([
    Post('draft'),
    HttpCode(200),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], PlanningController.prototype, "draft", null);
__decorate([
    Post('apply'),
    HttpCode(200),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], PlanningController.prototype, "apply", null);
PlanningController = __decorate([
    Controller('planning'),
    UseGuards(JwtAuthGuard, WorkspaceAccessGuard),
    __metadata("design:paramtypes", [PlanningService])
], PlanningController);
export { PlanningController };
//# sourceMappingURL=planning.controller.js.map