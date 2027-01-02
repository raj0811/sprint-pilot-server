import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { objectBody, objectId, requiredText } from '../../common/validation/request-fields.js';
import { APP_KINDS, type AppKind } from '../../database/schema/app-item.schema.js';
import { DatabaseService } from '../../database/database.service.js';
import { appData } from './app-data.js';

export const ITEM_LIMITS: Record<AppKind, number> = { note: 200, sheet: 100, canvas: 50, event: 1000 };

@Injectable()
export class AppsService {
  constructor(private readonly database: DatabaseService) {}

  /** Events include their data so the calendar needs one request. */
  list(userId: string, kind: string) {
    const scope = this.scope(userId, kind);
    return this.database.AppItemSchema.find(scope)
      .select(scope.kind === 'event' ? '' : '-data')
      .sort({ updatedAt: -1 })
      .limit(ITEM_LIMITS[scope.kind])
      .lean()
      .exec();
  }

  async get(userId: string, kind: string, id: string) {
    const item = await this.database.AppItemSchema.findOne({
      ...this.scope(userId, kind),
      _id: objectId(id),
    })
      .lean()
      .exec();
    if (!item) throw new NotFoundException('Item not found.');
    return item;
  }

  async create(userId: string, kind: string, body: unknown) {
    const scope = this.scope(userId, kind);
    const { title, data } = objectBody(body);
    const fields = {
      title: requiredText(title, 'Title', 100),
      data: appData(scope.kind, data ?? {}),
    };
    // A soft cap: concurrent requests may exceed it by a few items.
    if ((await this.database.AppItemSchema.countDocuments(scope)) >= ITEM_LIMITS[scope.kind])
      throw new ConflictException('You have reached the limit for this app. Delete something first.');
    const created = await this.database.AppItemSchema.create({ ...scope, ...fields });
    const { ownerId: _ownerId, ...item } = created.toObject();
    return item;
  }

  async update(userId: string, kind: string, id: string, body: unknown) {
    const scope = this.scope(userId, kind);
    const { title, data, revision } = objectBody(body);
    if (typeof revision !== 'number' || !Number.isSafeInteger(revision) || revision < 0)
      throw new BadRequestException('A valid revision is required.');
    const filter = { ...scope, _id: objectId(id) };
    const item = await this.database.AppItemSchema.findOneAndUpdate(
      { ...filter, revision },
      {
        $set: { title: requiredText(title, 'Title', 100), data: appData(scope.kind, data) },
        $inc: { revision: 1 },
      },
      { returnDocument: 'after', runValidators: true },
    )
      .lean()
      .exec();
    if (item) return item;
    if (!(await this.database.AppItemSchema.exists(filter)))
      throw new NotFoundException('Item not found.');
    throw new ConflictException('This changed in another session. Reload to see the latest version.');
  }

  async remove(userId: string, kind: string, id: string) {
    const result = await this.database.AppItemSchema.deleteOne({
      ...this.scope(userId, kind),
      _id: objectId(id),
    });
    if (!result.deletedCount) throw new NotFoundException('Item not found.');
  }

  /** Every query is limited to the verified user. */
  private scope(userId: string, kind: string) {
    if (!(APP_KINDS as readonly string[]).includes(kind))
      throw new NotFoundException('Unknown app.');
    return { ownerId: objectId(userId, 'userId'), kind: kind as AppKind };
  }
}
