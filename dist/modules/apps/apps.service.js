var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { objectBody, objectId, requiredText } from '../../common/validation/request-fields.js';
import { APP_KINDS } from '../../database/schema/app-item.schema.js';
import { DatabaseService } from '../../database/database.service.js';
import { appData } from './app-data.js';
export const ITEM_LIMITS = { note: 200, sheet: 100, canvas: 50, event: 1000 };
let AppsService = class AppsService {
    database;
    constructor(database) {
        this.database = database;
    }
    list(userId, kind) {
        const scope = this.scope(userId, kind);
        return this.database.AppItemSchema.find(scope)
            .select(scope.kind === 'event' ? '' : '-data')
            .sort({ updatedAt: -1 })
            .limit(ITEM_LIMITS[scope.kind])
            .lean()
            .exec();
    }
    async get(userId, kind, id) {
        const item = await this.database.AppItemSchema.findOne({
            ...this.scope(userId, kind),
            _id: objectId(id),
        })
            .lean()
            .exec();
        if (!item)
            throw new NotFoundException('Item not found.');
        return item;
    }
    async create(userId, kind, body) {
        const scope = this.scope(userId, kind);
        const { title, data } = objectBody(body);
        const fields = {
            title: requiredText(title, 'Title', 100),
            data: appData(scope.kind, data ?? {}),
        };
        if ((await this.database.AppItemSchema.countDocuments(scope)) >= ITEM_LIMITS[scope.kind])
            throw new ConflictException('You have reached the limit for this app. Delete something first.');
        const created = await this.database.AppItemSchema.create({ ...scope, ...fields });
        const { ownerId: _ownerId, ...item } = created.toObject();
        return item;
    }
    async update(userId, kind, id, body) {
        const scope = this.scope(userId, kind);
        const { title, data, revision } = objectBody(body);
        if (typeof revision !== 'number' || !Number.isSafeInteger(revision) || revision < 0)
            throw new BadRequestException('A valid revision is required.');
        const filter = { ...scope, _id: objectId(id) };
        const item = await this.database.AppItemSchema.findOneAndUpdate({ ...filter, revision }, {
            $set: { title: requiredText(title, 'Title', 100), data: appData(scope.kind, data) },
            $inc: { revision: 1 },
        }, { returnDocument: 'after', runValidators: true })
            .lean()
            .exec();
        if (item)
            return item;
        if (!(await this.database.AppItemSchema.exists(filter)))
            throw new NotFoundException('Item not found.');
        throw new ConflictException('This changed in another session. Reload to see the latest version.');
    }
    async remove(userId, kind, id) {
        const result = await this.database.AppItemSchema.deleteOne({
            ...this.scope(userId, kind),
            _id: objectId(id),
        });
        if (!result.deletedCount)
            throw new NotFoundException('Item not found.');
    }
    scope(userId, kind) {
        if (!APP_KINDS.includes(kind))
            throw new NotFoundException('Unknown app.');
        return { ownerId: objectId(userId, 'userId'), kind: kind };
    }
};
AppsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService])
], AppsService);
export { AppsService };
//# sourceMappingURL=apps.service.js.map