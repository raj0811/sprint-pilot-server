import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import type { AuthenticatedRequest } from '../../auth/authenticated-request.js';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { AppsService } from './apps.service.js';

@Controller('apps/:kind')
@UseGuards(JwtAuthGuard)
export class AppsController {
  constructor(private readonly apps: AppsService) {}

  @Get()
  list(@Req() req: AuthenticatedRequest, @Param('kind') kind: string) {
    return this.apps.list(req.user.sub, kind);
  }

  @Post()
  create(@Req() req: AuthenticatedRequest, @Param('kind') kind: string, @Body() body: unknown) {
    return this.apps.create(req.user.sub, kind, body);
  }

  @Get(':id')
  get(@Req() req: AuthenticatedRequest, @Param('kind') kind: string, @Param('id') id: string) {
    return this.apps.get(req.user.sub, kind, id);
  }

  @Patch(':id')
  update(
    @Req() req: AuthenticatedRequest,
    @Param('kind') kind: string,
    @Param('id') id: string,
    @Body() body: unknown,
  ) {
    return this.apps.update(req.user.sub, kind, id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Req() req: AuthenticatedRequest, @Param('kind') kind: string, @Param('id') id: string) {
    return this.apps.remove(req.user.sub, kind, id);
  }
}
