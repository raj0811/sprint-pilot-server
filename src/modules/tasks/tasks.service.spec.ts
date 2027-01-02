import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Types } from 'mongoose';
import { DatabaseService } from '../../database/database.service.js';
import { ImageUploadsService } from '../image-uploads/image-uploads.service.js';
import { ProjectsService } from '../projects/projects.service.js';
import { TasksService } from './tasks.service.js';

import { SlackNotificationsService } from '../slack/slack-notifications.service.js';

describe('TasksService', () => {
  const ownerId = new Types.ObjectId();
  const projectId = new Types.ObjectId();
  const destinationId = new Types.ObjectId();
  const taskId = new Types.ObjectId();
  const sprintId = new Types.ObjectId();
  const requireProject = vi.fn();
  const enqueue = vi.fn();
  const tasks = {
    findOne: vi.fn(),
    create: vi.fn(),
    findOneAndUpdate: vi.fn(),
    updateMany: vi.fn(),
    db: { transaction: vi.fn() },
  };
  const sprintExists = vi.fn();
  const findUser = vi.fn();
  const query = (value: unknown) => ({
    select: vi.fn().mockReturnThis(),
    sort: vi.fn().mockReturnThis(),
    lean: vi.fn().mockReturnThis(),
    session: vi.fn().mockReturnThis(),
    exec: vi.fn().mockResolvedValue(value),
  });
  let service: TasksService;

  beforeEach(async () => {
    vi.resetAllMocks();
    requireProject.mockResolvedValue(projectId);
    tasks.db.transaction.mockImplementation((run: (session: object) => Promise<unknown>) => run({}));
    sprintExists.mockReturnValue(query({ _id: sprintId }));
    findUser.mockReturnValue(query({ name: 'Alex' }));
    const module = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: SlackNotificationsService, useValue: { enqueue } },
        ImageUploadsService,
        { provide: ProjectsService, useValue: { requireProject } },
        {
          provide: DatabaseService,
          useValue: {
            TaskSchema: tasks,
            UserSchema: { findById: findUser },
            ProjectSchema: { updateOne: vi.fn().mockReturnValue(query({ matchedCount: 1 })) },
            SprintSchema: { exists: sprintExists, updateOne: vi.fn().mockReturnValue(query({ matchedCount: 1 })) },
          },
        },
      ],
    }).compile();
    service = module.get(TasksService);
  });

  it('requires a reason when leaving done', async () => {
    tasks.findOne.mockReturnValue(query({ status: 'done' }));
    for (const statusReason of [undefined, '  ', 'a'.repeat(1001)]) {
      await expect(service.update(String(ownerId), String(projectId), String(taskId), {
        status: 'todo', statusReason,
      })).rejects.toMatchObject({ status: 400 });
    }
    expect(tasks.findOneAndUpdate).not.toHaveBeenCalled();
  });

  it.each(['progress', 'in-progress'])('needs no reason to move out of %s', async (status) => {
    tasks.findOne.mockReturnValue(query({ status }));
    tasks.findOneAndUpdate.mockReturnValue(query({ status: 'done' }));
    for (const next of ['todo', 'done']) {
      await service.update(String(ownerId), String(projectId), String(taskId), { status: next });
    }
    expect(tasks.findOneAndUpdate).toHaveBeenCalledTimes(2);
  });

  it('records the authenticated editor and reason in the same write as the status', async () => {
    const actorId = new Types.ObjectId();
    tasks.findOne.mockReturnValue(query({ status: 'done', assigneeIds: [actorId] }));
    tasks.findOneAndUpdate.mockReturnValue(query({ status: 'progress' }));
    await service.update(String(ownerId), String(projectId), String(taskId), {
      status: 'progress', expectedStatus: 'done', statusReason: '  Reopened after QA  ',
    }, String(actorId));
    expect(findUser).toHaveBeenCalledWith(actorId);
    expect(tasks.findOneAndUpdate).toHaveBeenCalledWith(
      { _id: taskId, ownerId, projectId, status: 'done', assigneeIds: actorId },
      { $set: { status: 'progress' }, $push: { statusHistory: {
        actorId, actorName: 'Alex', fromStatus: 'done', toStatus: 'progress',
        reason: 'Reopened after QA', createdAt: expect.any(Date),
      } } },
      { returnDocument: 'after', runValidators: true },
    );
  });

  it('tracks ordinary transitions and skips duplicate entries for unchanged status', async () => {
    tasks.findOne.mockReturnValue(query({ status: 'todo' }));
    tasks.findOneAndUpdate.mockReturnValue(query({ status: 'progress' }));
    const update = (status: string) => service.update(String(ownerId), String(projectId), String(taskId), { status });
    await update('progress');
    await update('todo');
    expect(tasks.findOneAndUpdate).toHaveBeenNthCalledWith(1, expect.objectContaining({ status: 'todo' }),
      { $set: { status: 'progress' }, $push: { statusHistory: {
        actorId: ownerId, actorName: 'Alex', fromStatus: 'todo', toStatus: 'progress', createdAt: expect.any(Date),
      } } }, expect.anything());
    expect(tasks.findOneAndUpdate).toHaveBeenNthCalledWith(2, expect.anything(), { $set: { status: 'todo' } }, expect.anything());
  });

  it('rejects stale status changes before writing and during a concurrent write', async () => {
    tasks.findOne.mockReturnValue(query({ status: 'progress' }));
    const move = (expectedStatus: string) => service.update(String(ownerId), String(projectId), String(taskId), {
      status: 'done', statusReason: 'Verified', expectedStatus,
    });
    await expect(move('todo')).rejects.toMatchObject({ status: 409 });
    expect(tasks.findOneAndUpdate).not.toHaveBeenCalled();
    tasks.findOneAndUpdate.mockReturnValue(query(null));
    await expect(move('progress')).rejects.toMatchObject({ status: 409 });
  });

  it('requires member authorization and a reason, and scopes the history to the assigned task', async () => {
    const actorId = new Types.ObjectId();
    const move = (body: unknown) => service.update(String(ownerId), String(projectId), String(taskId), body, String(actorId));
    const change = { status: 'qa', expectedStatus: 'done', statusReason: 'Verified' };
    tasks.findOne.mockReturnValueOnce(query(null)).mockReturnValueOnce(query({ status: 'done', assigneeIds: [], sprintId }))
      .mockReturnValue(query({ status: 'done', assigneeIds: [actorId] }));
    await expect(move(change)).rejects.toMatchObject({ status: 404 });
    await expect(move(change)).rejects.toMatchObject({ status: 403 });
    await expect(move({ ...change, actorId: ownerId })).rejects.toMatchObject({ status: 403 });
    await expect(move({ sprintId: null })).rejects.toMatchObject({ status: 403 });
    await expect(move({ order: 2 })).rejects.toMatchObject({ status: 403 });
    expect(sprintExists).not.toHaveBeenCalled();
    await expect(move({ status: 'qa' })).rejects.toMatchObject({ status: 400 });
    expect(tasks.findOneAndUpdate).not.toHaveBeenCalled();
    tasks.findOneAndUpdate.mockReturnValue(query({ status: 'qa' }));
    await move(change);
    expect(tasks.findOneAndUpdate).toHaveBeenCalledWith(
      { _id: taskId, ownerId, projectId, status: 'done', assigneeIds: actorId },
      { $set: { status: 'qa' }, $push: { statusHistory: expect.objectContaining({ actorId, reason: 'Verified' }) } },
      expect.anything(),
    );
  });

  it('requires a direct assignment for subtask edits and rechecks it at write time', async () => {
    const actor = new Types.ObjectId();
    const edit = () => service.update(String(ownerId), String(projectId), String(taskId), {
      title: 'Renamed', description: 'Notes', priority: 'high',
    }, String(actor));
    tasks.findOne.mockReturnValueOnce(query({ parentTaskId: new Types.ObjectId(), assigneeIds: [] }))
      .mockReturnValue(query({ parentTaskId: new Types.ObjectId(), assigneeIds: [actor] }));
    await expect(edit()).rejects.toMatchObject({ status: 403 });
    expect(tasks.findOneAndUpdate).not.toHaveBeenCalled();
    tasks.findOneAndUpdate.mockReturnValue(query(null));
    await expect(edit()).rejects.toMatchObject({ status: 409 });
    expect(tasks.findOneAndUpdate).toHaveBeenCalledWith(
      { _id: taskId, ownerId, projectId, assigneeIds: actor },
      { $set: { title: 'Renamed', description: 'Notes', priority: 'high' } },
      expect.anything(),
    );
  });

  it('rejects comments and attachments before side effects when the assignment is missing', async () => {
    const actor = new Types.ObjectId();
    tasks.findOne.mockReturnValue(query(null));
    await expect(service.addComment(String(ownerId), String(projectId), String(taskId), { body: 'Notes' }, String(actor)))
      .rejects.toMatchObject({ status: 403 });
    await expect(service.addImage(String(ownerId), String(projectId), String(taskId), undefined, String(actor)))
      .rejects.toMatchObject({ status: 403 });
    expect(tasks.findOne).toHaveBeenCalledWith({ _id: taskId, ownerId, projectId, assigneeIds: actor });
    expect(findUser).not.toHaveBeenCalled();
    expect(tasks.findOneAndUpdate).not.toHaveBeenCalled();
  });

  it('creates a subtask in its owned parent task’s sprint', async () => {
    tasks.findOne
      .mockReturnValueOnce(query({ sprintId }))
      .mockReturnValueOnce(query({ order: 2 }));
    tasks.create.mockImplementation(async (input: unknown) => input);
    const result = await service.create(String(ownerId), String(projectId), {
      title: 'Follow up',
      startDate: '2027-01-05',
      endDate: '2027-01-08',
      parentTaskId: String(taskId),
    });

    expect(requireProject).toHaveBeenCalledWith(
      String(ownerId),
      String(projectId),
    );
    expect(tasks.findOne).toHaveBeenNthCalledWith(1, {
      _id: taskId,
      ownerId,
      projectId,
      parentTaskId: { $exists: false },
    });
    expect(result).toMatchObject({
      ownerId,
      projectId,
      sprintId,
      parentTaskId: taskId,
      order: 3,
      startDate: new Date('2027-01-05'),
      endDate: new Date('2027-01-08'),
      dueDate: new Date('2027-01-08'),
    });
  });

  it('creates ranked backlog tasks and keeps their subtasks outside a sprint', async () => {
    tasks.findOne.mockReturnValueOnce(query({ order: 4 }))
      .mockReturnValueOnce(query({}))
      .mockReturnValueOnce(query(null));
    tasks.create.mockImplementation(async (input: unknown) => input);
    const root = await service.create(String(ownerId), String(projectId), { title: 'Backlog work', sprintId: null });
    const child = await service.create(String(ownerId), String(projectId), { title: 'Child work', parentTaskId: String(taskId) });
    expect(root).toMatchObject({ order: 5 });
    expect(root).not.toHaveProperty('sprintId');
    expect(child).toMatchObject({ order: 0, parentTaskId: taskId });
    expect(child).not.toHaveProperty('sprintId');
    expect(sprintExists).not.toHaveBeenCalled();
  });

  it('checks a partial date update against a legacy deadline and can clear it', async () => {
    tasks.findOne.mockReturnValue(
      query({ sprintId, dueDate: new Date('2027-01-08') }),
    );
    tasks.findOneAndUpdate.mockReturnValue(query({ _id: taskId }));
    await expect(
      service.update(String(ownerId), String(projectId), String(taskId), {
        startDate: '2027-01-09',
      }),
    ).rejects.toThrow('endDate must be on or after startDate');
    expect(tasks.findOneAndUpdate).not.toHaveBeenCalled();
    await service.update(String(ownerId), String(projectId), String(taskId), {
      startDate: '2027-01-09',
      endDate: '',
    });
    expect(tasks.findOneAndUpdate).toHaveBeenCalledWith(
      { _id: taskId, ownerId, projectId },
      {
        $set: { startDate: new Date('2027-01-09') },
        $unset: { endDate: 1, dueDate: 1 },
      },
      { returnDocument: 'after', runValidators: true },
    );
  });

  it('queues only newly added assignees from the atomic previous assignment', async () => {
    tasks.findOneAndUpdate
      .mockReturnValueOnce(query({ _id: taskId, assigneeIds: [] }))
      .mockReturnValueOnce(query({ _id: taskId, assigneeIds: [ownerId] }));
    const body = { assigneeIds: [String(ownerId)] };
    await expect(
      service.assign(String(ownerId), String(projectId), String(taskId), body),
    ).resolves.toMatchObject({ _id: taskId, assigneeIds: [ownerId] });
    await service.assign(
      String(ownerId),
      String(projectId),
      String(taskId),
      body,
    );
    expect(enqueue).toHaveBeenCalledTimes(1);
    expect(enqueue).toHaveBeenCalledWith(ownerId, projectId, [
      { kind: 'assignment', itemId: taskId, assigneeIds: [ownerId] },
    ]);
  });

  it('rejects a transfer when the destination project is unavailable to the owner', async () => {
    tasks.findOne.mockReturnValue(query({ sprintId }));
    requireProject
      .mockResolvedValueOnce(projectId)
      .mockRejectedValueOnce(new NotFoundException('Project not found.'));

    await expect(
      service.update(String(ownerId), String(projectId), String(taskId), {
        projectId: String(destinationId),
        sprintId: String(sprintId),
      }),
    ).rejects.toMatchObject({ status: 404 });
    expect(requireProject).toHaveBeenNthCalledWith(
      2,
      String(ownerId),
      String(destinationId),
    );
    expect(tasks.findOneAndUpdate).not.toHaveBeenCalled();
  });

  it('moves a task and its direct subtasks to a sprint in one transaction', async () => {
    const destinationSprint = new Types.ObjectId();
    const session = {};
    tasks.findOne.mockReturnValue(query({ sprintId }));
    sprintExists.mockReturnValue(query({ _id: destinationSprint }));
    tasks.db.transaction.mockImplementation(
      (run: (session: object) => Promise<unknown>) => run(session),
    );
    tasks.findOneAndUpdate.mockReturnValue(
      query({ _id: taskId, sprintId: destinationSprint }),
    );
    tasks.updateMany.mockReturnValue(query({ modifiedCount: 2 }));

    await expect(
      service.update(String(ownerId), String(projectId), String(taskId), {
        sprintId: String(destinationSprint),
      }),
    ).resolves.toMatchObject({ sprintId: destinationSprint });
    expect(tasks.findOneAndUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ _id: taskId, ownerId, projectId, sprintId }),
      { $set: { projectId, sprintId: destinationSprint } },
      expect.objectContaining({ session }),
    );
    expect(tasks.updateMany).toHaveBeenCalledWith(
      { parentTaskId: taskId, ownerId, projectId },
      { $set: { projectId, sprintId: destinationSprint } },
      { session, runValidators: true },
    );
  });
});
