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
let SprintCapacity = class SprintCapacity {
    userId;
    hours;
    role;
};
__decorate([
    Prop({ type: Types.ObjectId, required: true }),
    __metadata("design:type", Types.ObjectId)
], SprintCapacity.prototype, "userId", void 0);
__decorate([
    Prop({ type: Number, required: true, min: 0, max: 1000 }),
    __metadata("design:type", Number)
], SprintCapacity.prototype, "hours", void 0);
__decorate([
    Prop({ trim: true, maxlength: 60 }),
    __metadata("design:type", String)
], SprintCapacity.prototype, "role", void 0);
SprintCapacity = __decorate([
    Schema({ _id: false })
], SprintCapacity);
export { SprintCapacity };
const SprintCapacitySchema = SchemaFactory.createForClass(SprintCapacity);
let Sprint = class Sprint {
    version;
    ownerId;
    projectId;
    name;
    goal;
    status;
    startDate;
    endDate;
    leaderId;
    images;
    capacity;
    baseline;
    closure;
    scopeEvents;
};
__decorate([
    Prop({ required: true, index: true, select: false }),
    __metadata("design:type", Types.ObjectId)
], Sprint.prototype, "ownerId", void 0);
__decorate([
    Prop({ required: true, index: true }),
    __metadata("design:type", Types.ObjectId)
], Sprint.prototype, "projectId", void 0);
__decorate([
    Prop({ required: true, trim: true, minlength: 1, maxlength: 120 }),
    __metadata("design:type", String)
], Sprint.prototype, "name", void 0);
__decorate([
    Prop({ trim: true, maxlength: 2000, default: '' }),
    __metadata("design:type", String)
], Sprint.prototype, "goal", void 0);
__decorate([
    Prop({ enum: ['planned', 'active', 'completed'], default: 'planned' }),
    __metadata("design:type", String)
], Sprint.prototype, "status", void 0);
__decorate([
    Prop({ type: Date }),
    __metadata("design:type", Date)
], Sprint.prototype, "startDate", void 0);
__decorate([
    Prop({ type: Date }),
    __metadata("design:type", Date)
], Sprint.prototype, "endDate", void 0);
__decorate([
    Prop({ type: Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], Sprint.prototype, "leaderId", void 0);
__decorate([
    Prop({ type: [ImageAttachmentSchema], default: [] }),
    __metadata("design:type", Array)
], Sprint.prototype, "images", void 0);
__decorate([
    Prop({ type: [SprintCapacitySchema], default: undefined }),
    __metadata("design:type", Array)
], Sprint.prototype, "capacity", void 0);
__decorate([
    Prop({ type: MongooseSchema.Types.Mixed, select: false }),
    __metadata("design:type", Object)
], Sprint.prototype, "baseline", void 0);
__decorate([
    Prop({ type: MongooseSchema.Types.Mixed, select: false }),
    __metadata("design:type", Object)
], Sprint.prototype, "closure", void 0);
__decorate([
    Prop({ type: [MongooseSchema.Types.Mixed], default: undefined, select: false }),
    __metadata("design:type", Array)
], Sprint.prototype, "scopeEvents", void 0);
Sprint = __decorate([
    Schema({ timestamps: true, versionKey: false })
], Sprint);
export { Sprint };
export const SprintSchemaDefinition = SchemaFactory.createForClass(Sprint);
SprintSchemaDefinition.plugin(trackWorkVersions);
//# sourceMappingURL=sprint.schema.js.map