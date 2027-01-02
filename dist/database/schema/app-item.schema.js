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
export const APP_KINDS = ['note', 'sheet', 'canvas', 'event'];
let AppItem = class AppItem {
    ownerId;
    kind;
    title;
    data;
    revision;
};
__decorate([
    Prop({ required: true, type: MongoSchema.Types.ObjectId, select: false }),
    __metadata("design:type", Types.ObjectId)
], AppItem.prototype, "ownerId", void 0);
__decorate([
    Prop({ required: true, enum: APP_KINDS, type: String }),
    __metadata("design:type", String)
], AppItem.prototype, "kind", void 0);
__decorate([
    Prop({ required: true, maxlength: 100 }),
    __metadata("design:type", String)
], AppItem.prototype, "title", void 0);
__decorate([
    Prop({ type: MongoSchema.Types.Mixed, required: true }),
    __metadata("design:type", Object)
], AppItem.prototype, "data", void 0);
__decorate([
    Prop({ required: true, default: 0 }),
    __metadata("design:type", Number)
], AppItem.prototype, "revision", void 0);
AppItem = __decorate([
    Schema({ timestamps: true, versionKey: false, minimize: false })
], AppItem);
export { AppItem };
export const AppItemSchemaDefinition = SchemaFactory.createForClass(AppItem);
AppItemSchemaDefinition.index({ ownerId: 1, kind: 1, updatedAt: -1 });
//# sourceMappingURL=app-item.schema.js.map