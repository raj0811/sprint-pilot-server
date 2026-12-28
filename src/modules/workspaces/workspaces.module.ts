import { Module } from '@nestjs/common';
import { AuthModule } from '../../auth/auth.module.js';
import { DatabaseModule } from '../../database/database.module.js';
import { WorkspacesController } from './workspaces.controller.js';
import { WorkspacesService } from './workspaces.service.js';
import { ProjectInvitesController } from './project-invites.controller.js';

@Module({
  imports: [AuthModule, DatabaseModule],
  controllers: [WorkspacesController, ProjectInvitesController],
  providers: [WorkspacesService],
})
export class WorkspacesModule {}
