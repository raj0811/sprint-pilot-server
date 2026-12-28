import { Body, Controller, Get, Header, Param, Post, Req, UseGuards } from '@nestjs/common';
import type { AuthenticatedRequest } from '../../auth/authenticated-request.js';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard.js';
import { WorkspaceAccessGuard } from '../../auth/workspace-access.guard.js';
import { WorkspacesService } from './workspaces.service.js';

@Controller('api/v1')
@UseGuards(JwtAuthGuard)
export class ProjectInvitesController {
  constructor(private readonly workspaces: WorkspacesService) {}

  @Get('assigned-projects')
  @Header('Cache-Control', 'no-store')
  assigned(@Req() request: AuthenticatedRequest) {
    return this.workspaces.assignedProjects(request.user.sub);
  }

  @Post('projects/:projectId/invites')
  @UseGuards(WorkspaceAccessGuard)
  invite(
    @Req() request: AuthenticatedRequest,
    @Param('projectId') projectId: string,
    @Body() body: unknown,
  ) {
    return this.workspaces.inviteProject(request.user.sub, projectId, body);
  }
}
