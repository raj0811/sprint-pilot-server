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
const objectId = MongoSchema.Types.ObjectId;
let SlackInstallation = class SlackInstallation {
    ownerId;
    teamId;
    teamName;
    encryptedToken;
};
__decorate([
    Prop({ type: objectId, required: true, unique: true }),
    __metadata("design:type", Types.ObjectId)
], SlackInstallation.prototype, "ownerId", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], SlackInstallation.prototype, "teamId", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], SlackInstallation.prototype, "teamName", void 0);
__decorate([
    Prop({ required: true, select: false }),
    __metadata("design:type", String)
], SlackInstallation.prototype, "encryptedToken", void 0);
SlackInstallation = __decorate([
    Schema({ versionKey: false })
], SlackInstallation);
export { SlackInstallation };
export const SlackInstallationSchema = SchemaFactory.createForClass(SlackInstallation);
let SlackOAuthState = class SlackOAuthState {
    digest;
    ownerId;
    projectId;
    expiresAt;
};
__decorate([
    Prop({ required: true, unique: true }),
    __metadata("design:type", String)
], SlackOAuthState.prototype, "digest", void 0);
__decorate([
    Prop({ type: objectId, required: true }),
    __metadata("design:type", Types.ObjectId)
], SlackOAuthState.prototype, "ownerId", void 0);
__decorate([
    Prop({ type: objectId, required: true }),
    __metadata("design:type", Types.ObjectId)
], SlackOAuthState.prototype, "projectId", void 0);
__decorate([
    Prop({ required: true, type: Date, expires: 0 }),
    __metadata("design:type", Date)
], SlackOAuthState.prototype, "expiresAt", void 0);
SlackOAuthState = __decorate([
    Schema({ versionKey: false })
], SlackOAuthState);
export { SlackOAuthState };
export const SlackOAuthStateSchema = SchemaFactory.createForClass(SlackOAuthState);
let SlackProjectSettings = class SlackProjectSettings {
    teamId;
    channelId;
    channelName;
    announceSprints;
    announceTasks;
    notifyAssignees;
    mentionAssignees;
};
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], SlackProjectSettings.prototype, "teamId", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], SlackProjectSettings.prototype, "channelId", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], SlackProjectSettings.prototype, "channelName", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", Boolean)
], SlackProjectSettings.prototype, "announceSprints", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", Boolean)
], SlackProjectSettings.prototype, "announceTasks", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", Boolean)
], SlackProjectSettings.prototype, "notifyAssignees", void 0);
__decorate([
    Prop({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], SlackProjectSettings.prototype, "mentionAssignees", void 0);
SlackProjectSettings = __decorate([
    Schema({ _id: false })
], SlackProjectSettings);
export { SlackProjectSettings };
export const SlackProjectSettingsSchema = SchemaFactory.createForClass(SlackProjectSettings);
let SlackNotification = class SlackNotification {
    key;
    ownerId;
    projectId;
    itemId;
    assigneeId;
    kind;
    teamId;
    channelId;
    attempts;
    status;
    nextAttemptAt;
    expiresAt;
};
__decorate([
    Prop({ required: true, unique: true }),
    __metadata("design:type", String)
], SlackNotification.prototype, "key", void 0);
__decorate([
    Prop({ required: true, type: objectId }),
    __metadata("design:type", Types.ObjectId)
], SlackNotification.prototype, "ownerId", void 0);
__decorate([
    Prop({ required: true, type: objectId }),
    __metadata("design:type", Types.ObjectId)
], SlackNotification.prototype, "projectId", void 0);
__decorate([
    Prop({ required: true, type: objectId }),
    __metadata("design:type", Types.ObjectId)
], SlackNotification.prototype, "itemId", void 0);
__decorate([
    Prop({ type: objectId }),
    __metadata("design:type", Types.ObjectId)
], SlackNotification.prototype, "assigneeId", void 0);
__decorate([
    Prop({
        type: String,
        required: true,
        enum: ['sprint', 'task', 'assignment', 'assignment_channel'],
    }),
    __metadata("design:type", String)
], SlackNotification.prototype, "kind", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], SlackNotification.prototype, "teamId", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], SlackNotification.prototype, "channelId", void 0);
__decorate([
    Prop({ required: true, default: 0 }),
    __metadata("design:type", Number)
], SlackNotification.prototype, "attempts", void 0);
__decorate([
    Prop({
        type: String,
        required: true,
        default: 'pending',
        enum: ['pending', 'sent', 'skipped', 'failed'],
    }),
    __metadata("design:type", String)
], SlackNotification.prototype, "status", void 0);
__decorate([
    Prop({ required: true, type: Date }),
    __metadata("design:type", Date)
], SlackNotification.prototype, "nextAttemptAt", void 0);
__decorate([
    Prop({ type: Date, expires: 0 }),
    __metadata("design:type", Date)
], SlackNotification.prototype, "expiresAt", void 0);
SlackNotification = __decorate([
    Schema({ versionKey: false })
], SlackNotification);
export { SlackNotification };
export const SlackNotificationSchema = SchemaFactory.createForClass(SlackNotification);
SlackNotificationSchema.index({ status: 1, nextAttemptAt: 1 });
//# sourceMappingURL=slack.schema.js.map