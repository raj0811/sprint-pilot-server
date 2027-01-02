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
import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { AppsService } from './apps.service.js';
let AppsController = class AppsController {
    apps;
    constructor(apps) {
        this.apps = apps;
    }
    list(req, kind) {
        return this.apps.list(req.user.sub, kind);
    }
    create(req, kind, body) {
        return this.apps.create(req.user.sub, kind, body);
    }
    get(req, kind, id) {
        return this.apps.get(req.user.sub, kind, id);
    }
    update(req, kind, id, body) {
        return this.apps.update(req.user.sub, kind, id, body);
    }
    remove(req, kind, id) {
        return this.apps.remove(req.user.sub, kind, id);
    }
};
__decorate([
    Get(),
    __param(0, Req()),
    __param(1, Param('kind')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AppsController.prototype, "list", null);
__decorate([
    Post(),
    __param(0, Req()),
    __param(1, Param('kind')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], AppsController.prototype, "create", null);
__decorate([
    Get(':id'),
    __param(0, Req()),
    __param(1, Param('kind')),
    __param(2, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], AppsController.prototype, "get", null);
__decorate([
    Patch(':id'),
    __param(0, Req()),
    __param(1, Param('kind')),
    __param(2, Param('id')),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], AppsController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    __param(0, Req()),
    __param(1, Param('kind')),
    __param(2, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], AppsController.prototype, "remove", null);
AppsController = __decorate([
    Controller('apps/:kind'),
    UseGuards(JwtAuthGuard),
    __metadata("design:paramtypes", [AppsService])
], AppsController);
export { AppsController };
//# sourceMappingURL=apps.controller.js.map