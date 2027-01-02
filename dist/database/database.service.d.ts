import type { Model } from 'mongoose';
import { User } from './schema/user.schema.js';
import { Project } from './schema/project.schema.js';
import { Sprint } from './schema/sprint.schema.js';
import { Task } from './schema/task.schema.js';
import { Canvas } from './schema/canvas.schema.js';
import { PlanningRun } from './schema/planning-run.schema.js';
import { WorkspaceMember, WorkspaceTeam, WorkspaceInvite } from './schema/workspace.schema.js';
import { SlackInstallation, SlackNotification, SlackOAuthState } from './schema/slack.schema.js';
import { AppItem } from './schema/app-item.schema.js';
export declare class DatabaseService {
    readonly UserSchema: Model<User>;
    readonly ProjectSchema: Model<Project>;
    readonly SprintSchema: Model<Sprint>;
    readonly TaskSchema: Model<Task>;
    readonly CanvasSchema: Model<Canvas>;
    readonly AppItemSchema: Model<AppItem>;
    readonly PlanningRunSchema: Model<PlanningRun>;
    readonly WorkspaceMemberSchema: Model<WorkspaceMember>;
    readonly WorkspaceTeamSchema: Model<WorkspaceTeam>;
    readonly WorkspaceInviteSchema: Model<WorkspaceInvite>;
    readonly SlackInstallationSchema: Model<SlackInstallation>;
    readonly SlackNotificationSchema: Model<SlackNotification>;
    readonly SlackOAuthStateSchema: Model<SlackOAuthState>;
    constructor(UserSchema: Model<User>, ProjectSchema: Model<Project>, SprintSchema: Model<Sprint>, TaskSchema: Model<Task>, CanvasSchema: Model<Canvas>, AppItemSchema: Model<AppItem>, PlanningRunSchema: Model<PlanningRun>, WorkspaceMemberSchema: Model<WorkspaceMember>, WorkspaceTeamSchema: Model<WorkspaceTeam>, WorkspaceInviteSchema: Model<WorkspaceInvite>, SlackInstallationSchema: Model<SlackInstallation>, SlackNotificationSchema: Model<SlackNotification>, SlackOAuthStateSchema: Model<SlackOAuthState>);
}
