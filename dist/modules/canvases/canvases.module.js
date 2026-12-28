var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { AuthModule } from '../../auth/auth.module.js';
import { DatabaseModule } from '../../database/database.module.js';
import { ProjectsModule } from '../projects/projects.module.js';
import { CanvasesController } from './canvases.controller.js';
import { CanvasesService } from './canvases.service.js';
import { CanvasDraftsService } from './canvas-drafts.service.js';
let CanvasesModule = class CanvasesModule {
};
CanvasesModule = __decorate([
    Module({
        imports: [AuthModule, DatabaseModule, ProjectsModule],
        controllers: [CanvasesController],
        providers: [CanvasesService, CanvasDraftsService],
    })
], CanvasesModule);
export { CanvasesModule };
//# sourceMappingURL=canvases.module.js.map