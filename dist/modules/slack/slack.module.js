var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { AuthModule } from '../../auth/auth.module.js';
import { DatabaseModule } from '../../database/database.module.js';
import { SlackNotificationsService } from './slack-notifications.service.js';
import { ProjectSlackController, SlackOAuthController, } from './slack.controller.js';
import { SlackService } from './slack.service.js';
let SlackModule = class SlackModule {
};
SlackModule = __decorate([
    Module({
        imports: [AuthModule, DatabaseModule],
        controllers: [ProjectSlackController, SlackOAuthController],
        providers: [SlackService, SlackNotificationsService],
        exports: [SlackNotificationsService],
    })
], SlackModule);
export { SlackModule };
//# sourceMappingURL=slack.module.js.map