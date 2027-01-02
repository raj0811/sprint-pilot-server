import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { AuthenticatedRequest } from './authenticated-request.js';
import { AuthService } from './auth.service.js';
import { JwtAuthGuard } from './jwt-auth.guard.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(
    @Body() body: { name?: unknown; email?: unknown; password?: unknown },
  ) {
    const name = requiredString(body.name, 'name');
    const email = requiredString(body.email, 'email');
    const password = requiredString(body.password, 'password');
    if (
      name.trim().length > 100 ||
      !/^\S+@\S+\.\S+$/.test(email) ||
      password.length < 12 ||
      password.length > 128
    ) {
      throw new BadRequestException(
        'Provide a valid name and email and a password between 12 and 128 characters.',
      );
    }
    return this.authService.register(name, email, password);
  }

  @Post('login')
  login(@Body() body: { email?: unknown; password?: unknown }) {
    return this.authService.login(
      requiredString(body.email, 'email'),
      requiredString(body.password, 'password'),
    );
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  me(@Req() request: AuthenticatedRequest) {
    return this.authService.profile(request.user.sub);
  }

  @Patch('profile')
  @UseGuards(JwtAuthGuard)
  updateProfile(@Req() request: AuthenticatedRequest, @Body() body: { name?: unknown }) {
    const name = requiredString(body.name, 'name');
    if (name.trim().length > 100)
      throw new BadRequestException('name must be at most 100 characters.');
    return this.authService.updateName(request.user.sub, name);
  }

  @Post('password')
  @HttpCode(204)
  @UseGuards(JwtAuthGuard)
  changePassword(
    @Req() request: AuthenticatedRequest,
    @Body() body: { currentPassword?: unknown; newPassword?: unknown },
  ) {
    const current = requiredString(body.currentPassword, 'currentPassword');
    const next = requiredString(body.newPassword, 'newPassword');
    if (next.length < 12 || next.length > 128 || current.length > 128)
      throw new BadRequestException('The new password must be between 12 and 128 characters.');
    return this.authService.changePassword(request.user.sub, current, next);
  }
}

function requiredString(value: unknown, field: string): string {
  if (typeof value !== 'string' || !value.trim())
    throw new BadRequestException(`${field} is required.`);
  return value;
}
