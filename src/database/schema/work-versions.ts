import { Schema, Types, type Model, type Query } from 'mongoose';

type Fields = Record<string, unknown>;
type Write = {
  $set?: Fields;
  $unset?: Fields;
  $push?: Fields;
  $setOnInsert?: Fields;
};

const revision = new Schema({
  version: { type: Number, required: true },
  actorId: { type: Types.ObjectId, required: true },
  changedAt: { type: Date, required: true },
  changes: { type: Schema.Types.Mixed, required: true },
}, { _id: false });

const literal = (value: unknown) => ({ $literal: value });
const previous = (field: string) => ({ $ifNull: ['$' + field, null] });

// Use the same server-side expression for single writes and each document in a bulk move.
async function versionedUpdate(
  model: Model<unknown>,
  filter: Fields,
  update: Write,
  orderOnly = false,
) {
  const actor = filter.assigneeIds ?? filter.ownerId;
  if (!(actor instanceof Types.ObjectId) || !(filter.ownerId instanceof Types.ObjectId))
    throw new Error('A scoped actor is required for work updates.');
  if (Object.keys(update).some((key) => !['$set', '$unset', '$push', '$setOnInsert'].includes(key)))
    throw new Error('Unsupported work update.');

  const set = update.$set ?? {};
  const unset = Object.keys(update.$unset ?? {});
  const push = update.$push ?? {};
  const keys = [...Object.keys(set), ...unset, ...Object.keys(push)];
  if (keys.some((key) => !model.schema.path(key) || ['version', 'versionHistory', 'ownerId'].includes(key)))
    throw new Error('Invalid work field.');

  // Mongoose skips casting and validators for aggregation updates. Validate the original
  // field values first, including embedded documents and the IDs in dependency arrays.
  const values = { ...set };
  for (const [key, value] of Object.entries(push)) {
    if (key === 'scopeEvents') continue;
    values[key] = [value];
  }
  const cast = await model.validate(values, Object.keys(values)) as Fields;
  const fields: Fields = {};
  const changes: Fields = {};
  for (const key of Object.keys(set)) {
    fields[key] = literal(cast[key]);
    if (key !== 'updatedAt') changes[key] = { before: previous(key), after: fields[key] };
  }
  for (const key of unset) {
    fields[key] = '$$REMOVE';
    changes[key] = { before: previous(key), after: null };
  }
  for (const [key, value] of Object.entries(push)) {
    const append = key === 'scopeEvents' ? (value as { $each: unknown[] }).$each : cast[key];
    const combined = { $concatArrays: [{ $ifNull: ['$' + key, []] }, literal(append)] };
    fields[key] = key === 'scopeEvents' ? { $slice: [combined, -1000] } : combined;
    changes[key] = { appended: literal(append) };
  }
  const version = orderOnly ? 'sprintOrderVersion' : 'version';
  const history = orderOnly ? 'sprintOrderHistory' : 'versionHistory';
  const next = { $add: [{ $ifNull: ['$' + version, 0] }, 1] };
  fields[version] = next;
  fields[history] = {
    $concatArrays: [
      { $ifNull: ['$' + history, []] },
      [{ version: next, actorId: literal(actor), changedAt: '$$NOW', changes }],
    ],
  };
  return [{ $set: fields }];
}

export function trackWorkVersions(schema: Schema) {
  schema.add({
    version: { type: Number, default: 0 },
    versionHistory: { type: [revision], select: false, default: undefined },
  });
  schema.set('toJSON', {
    transform(_document, result) {
      delete result.versionHistory;
      return result;
    },
  });
  schema.pre('validate', function () {
    if (!this.isNew) return;
    const snapshot = this.toObject({ transform: false }) as Fields;
    const { ownerId, _id, version: _version, versionHistory: _history, ...fields } = snapshot;
    this.set('version', 1);
    this.set('versionHistory', [{ version: 1, actorId: ownerId, changedAt: new Date(), changes: { created: fields } }]);
  });
  schema.pre<Query<unknown, unknown>>(['updateOne', 'updateMany', 'findOneAndUpdate'], async function () {
    const update = this.getUpdate();
    if (!update || Array.isArray(update)) throw new Error('Expected a scoped work update.');
    this.setOptions({ updatePipeline: true });
    this.setUpdate(await versionedUpdate(this.model, this.getFilter(), update));
  });
  schema.pre('bulkWrite', async function (operations) {
    for (const operation of operations) {
      if (!('updateOne' in operation)) throw new Error('Unsupported work batch.');
      const { filter, update } = operation.updateOne;
      if (Array.isArray(update)) throw new Error('Expected a scoped work update.');
      operation.updateOne.update = await versionedUpdate(this, filter, update);
    }
  });
}

// Display order belongs to the project, so record the entire ordering in its single write.
export function trackSprintOrder(schema: Schema) {
  schema.add({
    sprintOrderVersion: { type: Number, select: false },
    sprintOrderHistory: { type: [revision], select: false, default: undefined },
  });
  schema.pre<Query<unknown, unknown>>('updateOne', async function () {
    const update = this.getUpdate();
    if (!update || Array.isArray(update) || !update.$set?.sprintOrder) return;
    this.setOptions({ updatePipeline: true });
    this.setUpdate(await versionedUpdate(this.model, this.getFilter(), update, true));
  });
}
