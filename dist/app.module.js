var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { validateEnvironment } from './config/environment.js';
import { DatabaseModule } from './database/database.module.js';
import { AuthModule } from './auth/auth.module.js';
import { HealthModule } from './modules/health/health.module.js';
import { HttpErrorFilter } from './common/http/http-error.filter.js';
import { JsonObjectBodyPipe } from './common/http/json-object-body.pipe.js';
import { ProjectsModule } from './modules/projects/projects.module.js';
import { SprintsModule } from './modules/sprints/sprints.module.js';
import { TasksModule } from './modules/tasks/tasks.module.js';
import { CanvasesModule } from './modules/canvases/canvases.module.js';
import { PlanningModule } from './modules/planning/planning.module.js';
import { WorkspacesModule } from './modules/workspaces/workspaces.module.js';
import { GoogleModule } from './modules/google/google.module.js';
import { AppsModule } from './modules/apps/apps.module.js';
let AppModule = class AppModule {
};
AppModule = __decorate([
    Module({
        imports: [
            ConfigModule.forRoot({ isGlobal: true, validate: validateEnvironment }),
            DatabaseModule,
            AuthModule,
            HealthModule,
            ProjectsModule,
            SprintsModule,
            TasksModule,
            CanvasesModule,
            PlanningModule,
            WorkspacesModule,
            GoogleModule,
            AppsModule,
        ],
        controllers: [AppController],
        providers: [
            AppService,
            { provide: APP_FILTER, useClass: HttpErrorFilter },
            { provide: APP_PIPE, useClass: JsonObjectBodyPipe },
        ],
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map