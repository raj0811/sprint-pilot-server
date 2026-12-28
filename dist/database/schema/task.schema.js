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
import { Schema as MongooseSchema, Types } from 'mongoose';
import { ImageAttachmentSchema } from './attachment.schema.js';
import { trackWorkVersions } from './work-versions.js';
export const TASK_STATUSES = [
    'todo', 'progress', 'done', 'blocked', 'hold', 'qa', 'review', 'rollbacked',
    'in-progress',
];
let TaskComment = class TaskComment {
    userId;
    authorName;
    body;
    createdAt;
};
__decorate([
    Prop({ required: true, type: MongooseSchema.Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], TaskComment.prototype, "userId", void 0);
__decorate([
    Prop({ required: true, trim: true, maxlength: 100 }),
    __metadata("design:type", String)
], TaskComment.prototype, "authorName", void 0);
__decorate([
    Prop({ required: true, trim: true, maxlength: 2000 }),
    __metadata("design:type", String)
], TaskComment.prototype, "body", void 0);
__decorate([
    Prop({ required: true, default: Date.now }),
    __metadata("design:type", Date)
], TaskComment.prototype, "createdAt", void 0);
TaskComment = __decorate([
    Schema({ _id: false })
], TaskComment);
export { TaskComment };
export const TaskCommentSchema = SchemaFactory.createForClass(TaskComment);
let TaskStatusChange = class TaskStatusChange {
    actorId;
    actorName;
    fromStatus;
    toStatus;
    reason;
    createdAt;
};
__decorate([
    Prop({ required: true, type: MongooseSchema.Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], TaskStatusChange.prototype, "actorId", void 0);
__decorate([
    Prop({ required: true, trim: true, maxlength: 100 }),
    __metadata("design:type", String)
], TaskStatusChange.prototype, "actorName", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", String)
], TaskStatusChange.prototype, "fromStatus", void 0);
__decorate([
    Prop({ required: true, enum: TASK_STATUSES }),
    __metadata("design:type", String)
], TaskStatusChange.prototype, "toStatus", void 0);
__decorate([
    Prop({ trim: true, maxlength: 1000 }),
    __metadata("design:type", String)
], TaskStatusChange.prototype, "reason", void 0);
__decorate([
    Prop({ required: true }),
    __metadata("design:type", Date)
], TaskStatusChange.prototype, "createdAt", void 0);
TaskStatusChange = __decorate([
    Schema()
], TaskStatusChange);
export { TaskStatusChange };
const TaskStatusChangeSchema = SchemaFactory.createForClass(TaskStatusChange);
let TaskDependency = class TaskDependency {
    taskId;
    resolverId;
    nextAction;
};
__decorate([
    Prop({ type: Types.ObjectId, required: true }),
    __metadata("design:type", Types.ObjectId)
], TaskDependency.prototype, "taskId", void 0);
__decorate([
    Prop({ type: Types.ObjectId, required: true }),
    __metadata("design:type", Types.ObjectId)
], TaskDependency.prototype, "resolverId", void 0);
__decorate([
    Prop({ required: true, maxlength: 400 }),
    __metadata("design:type", String)
], TaskDependency.prototype, "nextAction", void 0);
TaskDependency = __decorate([
    Schema({ _id: false })
], TaskDependency);
export { TaskDependency };
const TaskDependencySchema = SchemaFactory.createForClass(TaskDependency);
let Task = class Task {
    version;
    ownerId;
    projectId;
    sprintId;
    parentTaskId;
    title;
    description;
    status;
    priority;
    order;
    comments;
    statusHistory;
    images;
    startDate;
    endDate;
    dueDate;
    assigneeIds;
    estimateHours;
    commitment;
    dependencies;
};
__decorate([
    Prop({ required: true, index: true, select: false }),
    __metadata("design:type", Types.ObjectId)
], Task.prototype, "ownerId", void 0);
__decorate([
    Prop({ required: true, index: true }),
    __metadata("design:type", Types.ObjectId)
], Task.prototype, "projectId", void 0);
__decorate([
    Prop({ type: MongooseSchema.Types.ObjectId, index: true }),
    __metadata("design:type", Types.ObjectId)
], Task.prototype, "sprintId", void 0);
__decorate([
    Prop({ type: MongooseSchema.Types.ObjectId, index: true }),
    __metadata("design:type", Types.ObjectId)
], Task.prototype, "parentTaskId", void 0);
__decorate([
    Prop({ required: true, trim: true, minlength: 1, maxlength: 160 }),
    __metadata("design:type", String)
], Task.prototype, "title", void 0);
__decorate([
    Prop({ trim: true, maxlength: 4000, default: '' }),
    __metadata("design:type", String)
], Task.prototype, "description", void 0);
__decorate([
    Prop({ enum: TASK_STATUSES, default: 'todo' }),
    __metadata("design:type", String)
], Task.prototype, "status", void 0);
__decorate([
    Prop({ enum: ['low', 'medium', 'high'], default: 'medium' }),
    __metadata("design:type", String)
], Task.prototype, "priority", void 0);
__decorate([
    Prop({ type: Number, min: 0, default: 0 }),
    __metadata("design:type", Number)
], Task.prototype, "order", void 0);
__decorate([
    Prop({ type: [TaskCommentSchema], default: [] }),
    __metadata("design:type", Array)
], Task.prototype, "comments", void 0);
__decorate([
    Prop({ type: [TaskStatusChangeSchema], default: [] }),
    __metadata("design:type", Array)
], Task.prototype, "statusHistory", void 0);
__decorate([
    Prop({ type: [ImageAttachmentSchema], default: [] }),
    __metadata("design:type", Array)
], Task.prototype, "images", void 0);
__decorate([
    Prop({ type: Date }),
    __metadata("design:type", Date)
], Task.prototype, "startDate", void 0);
__decorate([
    Prop({ type: Date }),
    __metadata("design:type", Date)
], Task.prototype, "endDate", void 0);
__decorate([
    Prop({ type: Date }),
    __metadata("design:type", Date)
], Task.prototype, "dueDate", void 0);
__decorate([
    Prop({ type: [MongooseSchema.Types.ObjectId], default: [] }),
    __metadata("design:type", Array)
], Task.prototype, "assigneeIds", void 0);
__decorate([
    Prop({ type: Number, min: 0.25, max: 1000 }),
    __metadata("design:type", Number)
], Task.prototype, "estimateHours", void 0);
__decorate([
    Prop({ enum: ['committed', 'stretch'] }),
    __metadata("design:type", String)
], Task.prototype, "commitment", void 0);
__decorate([
    Prop({ type: [TaskDependencySchema], default: undefined }),
    __metadata("design:type", Array)
], Task.prototype, "dependencies", void 0);
Task = __decorate([
    Schema({ timestamps: true, versionKey: false })
], Task);
export { Task };
export const TaskSchemaDefinition = SchemaFactory.createForClass(Task);
TaskSchemaDefinition.plugin(trackWorkVersions);
TaskSchemaDefinition.index({ ownerId: 1, projectId: 1, sprintId: 1, order: 1 });
//# sourceMappingURL=task.schema.js.map