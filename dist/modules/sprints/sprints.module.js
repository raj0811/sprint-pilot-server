var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { AuthModule } from '../../auth/auth.module.js';
import { DatabaseModule } from '../../database/database.module.js';
import { ImageUploadsModule } from '../image-uploads/image-uploads.module.js';
import { ProjectsModule } from '../projects/projects.module.js';
import { SprintsController } from './sprints.controller.js';
import { SprintsService } from './sprints.service.js';
import { SprintPlanController } from './sprint-plan.controller.js';
import { SprintPlanService } from './sprint-plan.service.js';
import { SlackModule } from '../slack/slack.module.js';
let SprintsModule = class SprintsModule {
};
SprintsModule = __decorate([
    Module({
        imports: [SlackModule, AuthModule, DatabaseModule, ImageUploadsModule, ProjectsModule],
        controllers: [SprintsController, SprintPlanController],
        providers: [SprintsService, SprintPlanService],
    })
], SprintsModule);
export { SprintsModule };
//# sourceMappingURL=sprints.module.js.map