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
import { Types } from 'mongoose';
import { ProjectFeatureSchema, } from './project-feature.schema.js';
import { ImageAttachment, ImageAttachmentSchema } from './attachment.schema.js';
import { trackSprintOrder } from './work-versions.js';
import { SlackProjectSettings, SlackProjectSettingsSchema, } from './slack.schema.js';
let ProjectLink = class ProjectLink {
    _id;
    label;
    url;
    icon;
    iconColor;
};
__decorate([
    Prop({ required: true, trim: true, maxlength: 80 }),
    __metadata("design:type", String)
], ProjectLink.prototype, "label", void 0);
__decorate([
    Prop({ required: true, maxlength: 2048 }),
    __metadata("design:type", String)
], ProjectLink.prototype, "url", void 0);
__decorate([
    Prop({ maxlength: 80 }),
    __metadata("design:type", String)
], ProjectLink.prototype, "icon", void 0);
__decorate([
    Prop({ match: /^#[\da-f]{6}$/i }),
    __metadata("design:type", String)
], ProjectLink.prototype, "iconColor", void 0);
ProjectLink = __decorate([
    Schema({ versionKey: false })
], ProjectLink);
export { ProjectLink };
const ProjectLinkSchema = SchemaFactory.createForClass(ProjectLink);
let Project = class Project {
    ownerId;
    name;
    description;
    links;
    features;
    sprintOrder;
    logo;
    slack;
    deletedAt;
    planningRevision;
};
__decorate([
    Prop({ required: true, index: true, select: false }),
    __metadata("design:type", Types.ObjectId)
], Project.prototype, "ownerId", void 0);
__decorate([
    Prop({ required: true, trim: true, minlength: 1, maxlength: 120 }),
    __metadata("design:type", String)
], Project.prototype, "name", void 0);
__decorate([
    Prop({ trim: true, maxlength: 2000, default: '' }),
    __metadata("design:type", String)
], Project.prototype, "description", void 0);
__decorate([
    Prop({ type: [ProjectLinkSchema], default: [] }),
    __metadata("design:type", Array)
], Project.prototype, "links", void 0);
__decorate([
    Prop({ type: [ProjectFeatureSchema], default: [] }),
    __metadata("design:type", Array)
], Project.prototype, "features", void 0);
__decorate([
    Prop({ type: [Types.ObjectId], default: undefined, select: false }),
    __metadata("design:type", Array)
], Project.prototype, "sprintOrder", void 0);
__decorate([
    Prop({ type: ImageAttachmentSchema }),
    __metadata("design:type", ImageAttachment)
], Project.prototype, "logo", void 0);
__decorate([
    Prop({ type: SlackProjectSettingsSchema, select: false }),
    __metadata("design:type", SlackProjectSettings)
], Project.prototype, "slack", void 0);
__decorate([
    Prop({ type: Date, select: false }),
    __metadata("design:type", Date)
], Project.prototype, "deletedAt", void 0);
__decorate([
    Prop({ type: Number, select: false }),
    __metadata("design:type", Number)
], Project.prototype, "planningRevision", void 0);
Project = __decorate([
    Schema({ timestamps: true, versionKey: false })
], Project);
export { Project };
export const ProjectSchemaDefinition = SchemaFactory.createForClass(Project);
ProjectSchemaDefinition.plugin(trackSprintOrder);
//# sourceMappingURL=project.schema.js.map