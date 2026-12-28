var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Schema as MongoSchema, Types } from 'mongoose';
let WorkspaceMember = class WorkspaceMember {
    ownerId;
    userId;
    teamIds;
    access;
    projectAccess;
    projectScopeUpdatedAt;
};
__decorate([
    Prop({ required: true, type: MongoSchema.Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], WorkspaceMember.prototype, "ownerId", void 0);
__decorate([
    Prop({ required: true, type: MongoSchema.Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], WorkspaceMember.prototype, "userId", void 0);
__decorate([
    Prop({ type: [MongoSchema.Types.ObjectId], default: [] }),
    __metadata("design:type", Array)
], WorkspaceMember.prototype, "teamIds", void 0);
__decorate([
    Prop({ enum: ['viewer', 'editor', 'project'], type: String }),
    __metadata("design:type", String)
], WorkspaceMember.prototype, "access", void 0);
__decorate([
    Prop({ type: MongoSchema.Types.Mixed }),
    __metadata("design:type", Object)
], WorkspaceMember.prototype, "projectAccess", void 0);
__decorate([
    Prop({ type: Date, select: false }),
    __metadata("design:type", Date)
], WorkspaceMember.prototype, "projectScopeUpdatedAt", void 0);
WorkspaceMember = __decorate([
    Schema({ timestamps: true, versionKey: false })
], WorkspaceMember);
export { WorkspaceMember };
export const WorkspaceMemberSchema = SchemaFactory.createForClass(WorkspaceMember);
WorkspaceMemberSchema.index({ ownerId: 1, userId: 1 }, { unique: true });
WorkspaceMemberSchema.index({ userId: 1 });
let WorkspaceTeam = class WorkspaceTeam {
    ownerId;
    name;
    nameKey;
};
__decorate([
    Prop({ required: true, type: MongoSchema.Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], WorkspaceTeam.prototype, "ownerId", void 0);
__decorate([
    Prop({ required: true, maxlength: 80 }),
    __metadata("design:type", String)
], WorkspaceTeam.prototype, "name", void 0);
__decorate([
    Prop({ required: true, select: false }),
    __metadata("design:type", String)
], WorkspaceTeam.prototype, "nameKey", void 0);
WorkspaceTeam = __decorate([
    Schema({ timestamps: true, versionKey: false })
], WorkspaceTeam);
export { WorkspaceTeam };
export const WorkspaceTeamSchema = SchemaFactory.createForClass(WorkspaceTeam);
WorkspaceTeamSchema.index({ ownerId: 1, nameKey: 1 }, { unique: true });
let WorkspaceInvite = class WorkspaceInvite {
    createdAt;
    ownerId;
    email;
    tokenHash;
    teamId;
    projectId;
    projectIds;
    access;
    expiresAt;
    acceptedBy;
};
__decorate([
    Prop({ required: true, type: MongoSchema.Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], WorkspaceInvite.prototype, "ownerId", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], WorkspaceInvite.prototype, "email", void 0);
__decorate([
    Prop({ required: true, unique: true, select: false }),
    __metadata("design:type", String)
], WorkspaceInvite.prototype, "tokenHash", void 0);
__decorate([
    Prop({ type: MongoSchema.Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], WorkspaceInvite.prototype, "teamId", void 0);
__decorate([
    Prop({ type: MongoSchema.Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], WorkspaceInvite.prototype, "projectId", void 0);
__decorate([
    Prop({ type: [MongoSchema.Types.ObjectId], default: undefined }),
    __metadata("design:type", Array)
], WorkspaceInvite.prototype, "projectIds", void 0);
__decorate([
    Prop({ enum: ['viewer', 'editor'], type: String }),
    __metadata("design:type", String)
], WorkspaceInvite.prototype, "access", void 0);
__decorate([
    Prop({ required: true, type: Date, expires: 0 }),
    __metadata("design:type", Date)
], WorkspaceInvite.prototype, "expiresAt", void 0);
__decorate([
    Prop({ type: MongoSchema.Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], WorkspaceInvite.prototype, "acceptedBy", void 0);
WorkspaceInvite = __decorate([
    Schema({ timestamps: true, versionKey: false })
], WorkspaceInvite);
export { WorkspaceInvite };
export const WorkspaceInviteSchema = SchemaFactory.createForClass(WorkspaceInvite);
//# sourceMappingURL=workspace.schema.js.map