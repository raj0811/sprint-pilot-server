import { BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { DatabaseService } from '../database/database.service.js';
import { AuthService } from './auth.service.js';

describe('AuthService password change', () => {
  const findById = vi.fn();
  const users = { findById, exists: vi.fn(), create: vi.fn() };
  const found = (user: unknown) =>
    findById.mockReturnValue({ select: () => ({ exec: () => Promise.resolve(user) }) });
  let service: AuthService;

  beforeEach(async () => {
    vi.resetAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: DatabaseService, useValue: { UserSchema: users } },
        { provide: ConfigService, useValue: { getOrThrow: () => 'x'.repeat(32) } },
      ],
    }).compile();
    service = module.get(AuthService);
  });

  it('requires the current password and replaces the stored hash', async () => {
    users.create.mockImplementation((fields: { passwordHash: string }) =>
      Promise.resolve({ ...fields, _id: 'id', email: 'a@example.test', name: 'A' }),
    );
    await service.register('A', 'a@example.test', 'first-password-123');
    const { passwordHash } = users.create.mock.calls[0]![0] as { passwordHash: string };
    const user = { passwordHash, save: vi.fn() };
    found(user);

    await expect(service.changePassword('id', 'wrong', 'second-password-123')).rejects.toThrow(
      BadRequestException,
    );
    expect(user.save).not.toHaveBeenCalled();

    await service.changePassword('id', 'first-password-123', 'second-password-123');
    expect(user.save).toHaveBeenCalled();
    expect(user.passwordHash).not.toBe(passwordHash);
  });

  it('refuses accounts that have no password', async () => {
    found({ save: vi.fn() });
    await expect(service.changePassword('id', 'a', 'second-password-123')).rejects.toThrow(
      'signs in with Google',
    );
  });
});
