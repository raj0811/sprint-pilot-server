import { createConnection, Types } from 'mongoose';
import { TaskSchemaDefinition } from './task.schema.js';
import { SprintSchemaDefinition } from './sprint.schema.js';
import { ProjectSchemaDefinition } from './project.schema.js';

describe('work version persistence', () => {
  const connection = createConnection();
  const tasks = connection.model('Task', TaskSchemaDefinition);
  const sprints = connection.model('Sprint', SprintSchemaDefinition);
  const projects = connection.model('Project', ProjectSchemaDefinition);
  const ownerId = new Types.ObjectId();
  const projectId = new Types.ObjectId();
  const actorId = new Types.ObjectId();
  const scope = { ownerId, projectId };
  const result = { acknowledged: true, matchedCount: 1, modifiedCount: 1, upsertedCount: 0, upsertedId: null };

  afterEach(() => vi.restoreAllMocks());
  afterAll(async () => { await connection.close(); });

  it('records creation once, including new subtasks from insertMany, and omits history from JSON', async () => {
    const task = new tasks({ ...scope, title: 'Work' });
    await task.validate();
    await task.validate();
    expect(task.version).toBe(1);
    expect(task.get('versionHistory')).toEqual([expect.objectContaining({
      version: 1, actorId: ownerId, changedAt: expect.any(Date),
      changes: { created: expect.objectContaining({ title: 'Work', status: 'todo' }) },
    })]);
    expect(task.toJSON()).not.toHaveProperty('versionHistory');
    const insert = vi.spyOn(tasks.collection, 'insertMany').mockResolvedValue({
      acknowledged: true, insertedCount: 2, insertedIds: {},
    });
    await tasks.insertMany(['One', 'Two'].map((title) => ({ ...scope, title, parentTaskId: task._id })));
    expect(insert.mock.calls[0][0]).toEqual([
      expect.objectContaining({ version: 1, versionHistory: [expect.objectContaining({ actorId: ownerId })] }),
      expect.objectContaining({ version: 1, versionHistory: [expect.objectContaining({ actorId: ownerId })] }),
    ]);
  });

  it('writes the editor, previous values and increment in the same update as the task edit', async () => {
    const write = vi.spyOn(tasks.collection, 'updateOne').mockResolvedValue(result);
    await tasks.updateOne({ ...scope, assigneeIds: actorId }, { $set: { description: '$literal text' }, $unset: { endDate: 1 } });
    const next = { $add: [{ $ifNull: ['$version', 0] }, 1] };
    expect(write.mock.calls[0][1]).toEqual([{ $set: expect.objectContaining({
      description: { $literal: '$literal text' }, endDate: '$$REMOVE', version: next,
      versionHistory: { $concatArrays: [
        { $ifNull: ['$versionHistory', []] },
        [{ actorId: { $literal: actorId }, version: next, changedAt: '$$NOW', changes: {
          description: { before: { $ifNull: ['$description', null] }, after: { $literal: '$literal text' } },
          endDate: { before: { $ifNull: ['$endDate', null] }, after: null },
        } }],
      ] },
    }) }]);
    await expect(tasks.updateOne(scope, { $set: { status: 'invalid' } })).rejects.toThrow();
    await expect(tasks.updateOne({ projectId }, { $set: { status: 'done' } })).rejects.toThrow();
    expect(write).toHaveBeenCalledTimes(1);
  });

  it('versions bulk moves, sprint scope events and sprint ordering', async () => {
    const move = vi.spyOn(tasks.collection, 'updateMany').mockResolvedValue(result);
    const bulk = vi.spyOn(tasks.collection, 'bulkWrite').mockResolvedValue({} as never);
    const sprint = vi.spyOn(sprints.collection, 'updateOne').mockResolvedValue(result);
    const project = vi.spyOn(projects.collection, 'updateOne').mockResolvedValue(result);
    await tasks.updateMany(scope, { $unset: { sprintId: 1 } });
    await tasks.bulkWrite([{ updateOne: { filter: scope, update: { $set: { order: 2 } } } }]);
    await sprints.updateOne(scope, { $push: { scopeEvents: { $each: [{ kind: 'removed' }], $slice: -1000 } } }, { timestamps: false });
    await projects.updateOne({ ownerId, _id: projectId }, { $set: { sprintOrder: [new Types.ObjectId()] } }, { timestamps: false });
    expect(move.mock.calls[0][1]).toHaveProperty('0.$set.versionHistory');
    expect(bulk.mock.calls[0][0]).toHaveProperty('0.updateOne.update.0.$set.versionHistory');
    expect(sprint.mock.calls[0][1]).toHaveProperty('0.$set.versionHistory');
    expect(sprint.mock.calls[0][1]).toHaveProperty('0.$set.scopeEvents.$slice.1', -1000);
    expect(project.mock.calls[0][1]).toHaveProperty('0.$set.sprintOrderHistory');
  });
});
