import { Test } from '@nestjs/testing';
import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';
import { DatabaseService } from '../../database/database.service.js';
import { AppsService } from './apps.service.js';
import { appData } from './app-data.js';

describe('AppsService', () => {
  const user = new Types.ObjectId().toString();
  const id = new Types.ObjectId().toString();
  const model = {
    findOne: vi.fn(),
    findOneAndUpdate: vi.fn(),
    exists: vi.fn(),
    create: vi.fn(),
    countDocuments: vi.fn(),
    deleteOne: vi.fn(),
  };
  const query = (value: unknown) => ({
    lean: vi.fn().mockReturnThis(),
    exec: vi.fn().mockResolvedValue(value),
  });
  let service: AppsService;

  beforeEach(async () => {
    vi.resetAllMocks();
    const module = await Test.createTestingModule({
      providers: [AppsService, { provide: DatabaseService, useValue: { AppItemSchema: model } }],
    }).compile();
    service = module.get(AppsService);
  });

  it('scopes reads, writes and deletes to the signed-in user', async () => {
    model.findOne.mockReturnValue(query(null));
    await expect(service.get(user, 'note', id)).rejects.toThrow(NotFoundException);
    model.deleteOne.mockResolvedValue({ deletedCount: 0 });
    await expect(service.remove(user, 'note', id)).rejects.toThrow(NotFoundException);
    for (const call of [model.findOne, model.deleteOne])
      expect(call).toHaveBeenCalledWith({
        ownerId: new Types.ObjectId(user),
        kind: 'note',
        _id: new Types.ObjectId(id),
      });
  });

  it('reports a stale revision as a conflict', async () => {
    model.findOneAndUpdate.mockReturnValue(query(null));
    model.exists.mockResolvedValue({ _id: id });
    await expect(
      service.update(user, 'note', id, { title: 'A', data: { text: 'b' }, revision: 1 }),
    ).rejects.toThrow(ConflictException);
  });

  it('refuses to create past the limit', async () => {
    model.countDocuments.mockResolvedValue(200);
    await expect(service.create(user, 'note', { title: 'A' })).rejects.toThrow(ConflictException);
    expect(model.create).not.toHaveBeenCalled();
  });

  it('rejects unknown apps', async () => {
    await expect(service.get(user, 'nope', id)).rejects.toThrow(NotFoundException);
  });

  it('stores only known, valid fields', () => {
    expect(appData('note', { text: 'hi', extra: 1 })).toEqual({ text: 'hi' });
    expect(appData('sheet', { cells: { A1: '=B2', B2: '' } })).toEqual({ cells: { A1: '=B2' } });
    expect(() => appData('sheet', { cells: { AA1: 'x' } })).toThrow(BadRequestException);
    expect(() => appData('sheet', { cells: { A201: 'x' } })).toThrow(BadRequestException);
    const day = { allDay: true, start: '2027-01-02', end: '2027-01-02' };
    expect(appData('event', day)).toMatchObject({ color: 'blue', start: '2027-01-02' });
    expect(() => appData('event', { ...day, end: '2027-01-01' })).toThrow(BadRequestException);
    expect(() => appData('event', { ...day, start: '2027-02-31' })).toThrow(BadRequestException);
    expect(() => appData('event', { ...day, allDay: false })).toThrow(BadRequestException);
  });
});
