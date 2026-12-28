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
export const CANVAS_SCOPES = ['project', 'sprint', 'task'];
let Canvas = class Canvas {
    ownerId;
    scope;
    scopeId;
    title;
    elements;
    scene;
    previewSvg;
    revision;
};
__decorate([
    Prop({ required: true, type: MongoSchema.Types.ObjectId, select: false }),
    __metadata("design:type", Types.ObjectId)
], Canvas.prototype, "ownerId", void 0);
__decorate([
    Prop({ required: true, enum: CANVAS_SCOPES, type: String }),
    __metadata("design:type", String)
], Canvas.prototype, "scope", void 0);
__decorate([
    Prop({ required: true, type: MongoSchema.Types.ObjectId }),
    __metadata("design:type", Types.ObjectId)
], Canvas.prototype, "scopeId", void 0);
__decorate([
    Prop({ required: true, maxlength: 100 }),
    __metadata("design:type", String)
], Canvas.prototype, "title", void 0);
__decorate([
    Prop({ type: [MongoSchema.Types.Mixed], default: [] }),
    __metadata("design:type", Array)
], Canvas.prototype, "elements", void 0);
__decorate([
    Prop({ type: MongoSchema.Types.Mixed, default: undefined }),
    __metadata("design:type", Object)
], Canvas.prototype, "scene", void 0);
__decorate([
    Prop({ type: String, default: '' }),
    __metadata("design:type", String)
], Canvas.prototype, "previewSvg", void 0);
__decorate([
    Prop({ required: true, default: 0 }),
    __metadata("design:type", Number)
], Canvas.prototype, "revision", void 0);
Canvas = __decorate([
    Schema({ timestamps: true, versionKey: false })
], Canvas);
export { Canvas };
export const CanvasSchemaDefinition = SchemaFactory.createForClass(Canvas);
CanvasSchemaDefinition.index({
    ownerId: 1,
    scope: 1,
    scopeId: 1,
    updatedAt: -1,
});
//# sourceMappingURL=canvas.schema.js.map