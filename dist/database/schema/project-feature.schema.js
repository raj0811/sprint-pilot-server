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
let ProjectFeatureComment = class ProjectFeatureComment {
    userId;
    authorName;
    body;
    createdAt;
};
__decorate([
    Prop({ required: true, type: MongooseSchema.Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], ProjectFeatureComment.prototype, "userId", void 0);
__decorate([
    Prop({ required: true, trim: true, maxlength: 100 }),
    __metadata("design:type", String)
], ProjectFeatureComment.prototype, "authorName", void 0);
__decorate([
    Prop({ required: true, trim: true, maxlength: 2000 }),
    __metadata("design:type", String)
], ProjectFeatureComment.prototype, "body", void 0);
__decorate([
    Prop({ required: true, default: Date.now }),
    __metadata("design:type", Date)
], ProjectFeatureComment.prototype, "createdAt", void 0);
ProjectFeatureComment = __decorate([
    Schema({ _id: true, id: false })
], ProjectFeatureComment);
export { ProjectFeatureComment };
export const ProjectFeatureCommentSchema = SchemaFactory.createForClass(ProjectFeatureComment);
let ProjectFeature = class ProjectFeature {
    title;
    description;
    completed;
    comments;
};
__decorate([
    Prop({ required: true, trim: true, minlength: 1, maxlength: 160 }),
    __metadata("design:type", String)
], ProjectFeature.prototype, "title", void 0);
__decorate([
    Prop({ trim: true, maxlength: 2000, default: '' }),
    __metadata("design:type", String)
], ProjectFeature.prototype, "description", void 0);
__decorate([
    Prop({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], ProjectFeature.prototype, "completed", void 0);
__decorate([
    Prop({ type: [ProjectFeatureCommentSchema], default: [] }),
    __metadata("design:type", Array)
], ProjectFeature.prototype, "comments", void 0);
ProjectFeature = __decorate([
    Schema({ _id: true, id: false })
], ProjectFeature);
export { ProjectFeature };
export const ProjectFeatureSchema = SchemaFactory.createForClass(ProjectFeature);
//# sourceMappingURL=project-feature.schema.js.map