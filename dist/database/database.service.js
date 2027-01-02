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
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema.js';
import { Project } from './schema/project.schema.js';
import { Sprint } from './schema/sprint.schema.js';
import { Task } from './schema/task.schema.js';
import { Canvas } from './schema/canvas.schema.js';
import { PlanningRun } from './schema/planning-run.schema.js';
import { WorkspaceMember, WorkspaceTeam, WorkspaceInvite } from './schema/workspace.schema.js';
import { SlackInstallation, SlackNotification, SlackOAuthState } from './schema/slack.schema.js';
import { AppItem } from './schema/app-item.schema.js';
let DatabaseService = class DatabaseService {
    UserSchema;
    ProjectSchema;
    SprintSchema;
    TaskSchema;
    CanvasSchema;
    AppItemSchema;
    PlanningRunSchema;
    WorkspaceMemberSchema;
    WorkspaceTeamSchema;
    WorkspaceInviteSchema;
    SlackInstallationSchema;
    SlackNotificationSchema;
    SlackOAuthStateSchema;
    constructor(UserSchema, ProjectSchema, SprintSchema, TaskSchema, CanvasSchema, AppItemSchema, PlanningRunSchema, WorkspaceMemberSchema, WorkspaceTeamSchema, WorkspaceInviteSchema, SlackInstallationSchema, SlackNotificationSchema, SlackOAuthStateSchema) {
        this.UserSchema = UserSchema;
        this.ProjectSchema = ProjectSchema;
        this.SprintSchema = SprintSchema;
        this.TaskSchema = TaskSchema;
        this.CanvasSchema = CanvasSchema;
        this.AppItemSchema = AppItemSchema;
        this.PlanningRunSchema = PlanningRunSchema;
        this.WorkspaceMemberSchema = WorkspaceMemberSchema;
        this.WorkspaceTeamSchema = WorkspaceTeamSchema;
        this.WorkspaceInviteSchema = WorkspaceInviteSchema;
        this.SlackInstallationSchema = SlackInstallationSchema;
        this.SlackNotificationSchema = SlackNotificationSchema;
        this.SlackOAuthStateSchema = SlackOAuthStateSchema;
    }
};
DatabaseService = __decorate([
    Injectable(),
    __param(0, InjectModel(User.name)),
    __param(1, InjectModel(Project.name)),
    __param(2, InjectModel(Sprint.name)),
    __param(3, InjectModel(Task.name)),
    __param(4, InjectModel(Canvas.name)),
    __param(5, InjectModel(AppItem.name)),
    __param(6, InjectModel(PlanningRun.name)),
    __param(7, InjectModel(WorkspaceMember.name)),
    __param(8, InjectModel(WorkspaceTeam.name)),
    __param(9, InjectModel(WorkspaceInvite.name)),
    __param(10, InjectModel(SlackInstallation.name)),
    __param(11, InjectModel(SlackNotification.name)),
    __param(12, InjectModel(SlackOAuthState.name)),
    __metadata("design:paramtypes", [Function, Function, Function, Function, Function, Function, Function, Function, Function, Function, Function, Function, Function])
], DatabaseService);
export { DatabaseService };
//# sourceMappingURL=database.service.js.map