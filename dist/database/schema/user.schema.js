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
export const USER_MODEL = 'User';
let User = class User {
    name;
    email;
    passwordHash;
    googleSubject;
    googleRefreshToken;
    googleScopes;
    googleRevokingUntil;
};
__decorate([
    Prop({ required: true, trim: true, minlength: 1, maxlength: 100 }),
    __metadata("design:type", String)
], User.prototype, "name", void 0);
__decorate([
    Prop({
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        maxlength: 254,
    }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    Prop({ select: false }),
    __metadata("design:type", String)
], User.prototype, "passwordHash", void 0);
__decorate([
    Prop({ unique: true, sparse: true }),
    __metadata("design:type", String)
], User.prototype, "googleSubject", void 0);
__decorate([
    Prop({ select: false }),
    __metadata("design:type", String)
], User.prototype, "googleRefreshToken", void 0);
__decorate([
    Prop({ type: [String], default: undefined }),
    __metadata("design:type", Array)
], User.prototype, "googleScopes", void 0);
__decorate([
    Prop({ type: Date, select: false }),
    __metadata("design:type", Date)
], User.prototype, "googleRevokingUntil", void 0);
User = __decorate([
    Schema({ timestamps: true, versionKey: false })
], User);
export { User };
export const UserSchemaDefinition = SchemaFactory.createForClass(User);
//# sourceMappingURL=user.schema.js.map