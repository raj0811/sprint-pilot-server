var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { ProjectsService } from '../projects/projects.service.js';
import { assignableMember } from '../workspaces/assignable-member.js';
import { ImageUploadsService, } from '../image-uploads/image-uploads.service.js';
import { objectBody, objectId, optionalDate, optionalText, requiredText, } from '../../common/validation/request-fields.js';
import { SlackNotificationsService } from '../slack/slack-notifications.service.js';
let SprintsService = class SprintsService {
    databaseService;
    projectsService;
    imageUploads;
    slack;
    constructor(databaseService, projectsService, imageUploads, slack) {
        this.databaseService = databaseService;
        this.projectsService = projectsService;
        this.imageUploads = imageUploads;
        this.slack = slack;
    }
    async list(ownerId, projectId) {
        const scope = {
            ownerId: objectId(ownerId),
            projectId: objectId(projectId, 'projectId'),
        };
        const order = await this.projectsService.getSprintOrder(scope.ownerId, scope.projectId);
        const sprints = await this.databaseService.SprintSchema.find(scope)
            .sort({ createdAt: -1, _id: -1 })
            .lean()
            .exec();
        const positions = new Map(order?.map((id, index) => [id.toString(), index]));
        return sprints.sort((left, right) => (positions.get(left._id.toString()) ?? -1) -
            (positions.get(right._id.toString()) ?? -1));
    }
    async create(ownerId, projectId, body) {
        await this.projectsService.requireProject(ownerId, projectId);
        const input = objectBody(body);
        const startDate = optionalDate(input.startDate, 'startDate');
        const endDate = optionalDate(input.endDate, 'endDate');
        if (startDate && endDate && startDate > endDate)
            throw new BadRequestException('endDate must be on or after startDate.');
        const created = await this.databaseService.SprintSchema.create({
            ownerId: objectId(ownerId),
            projectId: objectId(projectId),
            name: requiredText(input.name, 'name', 120),
            goal: optionalText(input.goal, 'goal', 2000),
            ...(startDate ? { startDate } : {}),
            ...(endDate ? { endDate } : {}),
        });
        await this.slack.enqueue(objectId(ownerId), objectId(projectId), [
            { kind: 'sprint', itemId: created._id },
        ]);
        return created;
    }
    async update(ownerId, projectId, sprintId, body) {
        const projectObjectId = await this.projectsService.requireProject(ownerId, projectId);
        const input = objectBody(body);
        const startDate = optionalDate(input.startDate, 'startDate');
        const endDate = optionalDate(input.endDate, 'endDate');
        if (startDate && endDate && startDate > endDate)
            throw new BadRequestException('endDate must be on or after startDate.');
        const status = requiredText(input.status, 'status', 20);
        if (!['planned', 'active', 'completed'].includes(status))
            throw new BadRequestException('status must be planned, active, or completed.');
        const updated = await this.databaseService.SprintSchema.findOneAndUpdate({
            _id: objectId(sprintId, 'sprintId'),
            ownerId: objectId(ownerId),
            projectId: projectObjectId,
            status,
        }, {
            $set: {
                name: requiredText(input.name, 'name', 120),
                goal: optionalText(input.goal, 'goal', 2000),
                ...(startDate ? { startDate } : {}),
                ...(endDate ? { endDate } : {}),
            },
            $unset: {
                ...(startDate ? {} : { startDate: 1 }),
                ...(endDate ? {} : { endDate: 1 }),
            },
        }, { returnDocument: 'after', runValidators: true })
            .lean()
            .exec();
        if (!updated)
            throw new NotFoundException('Sprint not found.');
        return updated;
    }
    async reorder(ownerId, projectId, body) {
        const projectObjectId = await this.projectsService.requireProject(ownerId, projectId);
        const ownerObjectId = objectId(ownerId);
        const { sprintIds } = objectBody(body);
        if (!Array.isArray(sprintIds) || sprintIds.length === 0)
            throw new BadRequestException('sprintIds must be a non-empty array.');
        const order = sprintIds.map((id) => objectId(id, 'sprintIds'));
        if (new Set(order.map(String)).size !== order.length)
            throw new BadRequestException('sprintIds must be unique.');
        const count = await this.databaseService.SprintSchema.countDocuments({
            _id: { $in: order },
            ownerId: ownerObjectId,
            projectId: projectObjectId,
        }).exec();
        if (count !== order.length)
            throw new BadRequestException('sprintIds must belong to this project.');
        await this.projectsService.saveSprintOrder(ownerObjectId, projectObjectId, order);
        return this.list(ownerId, projectId);
    }
    async assignLeader(owner, project, sprint, body) {
        const projectId = await this.projectsService.requireProject(owner, project);
        const leaderId = await assignableMember(this.databaseService, owner, String(projectId), objectBody(body).leaderId);
        const saved = await this.databaseService.SprintSchema.findOneAndUpdate({
            _id: objectId(sprint, 'sprintId'),
            ownerId: objectId(owner),
            projectId,
        }, leaderId ? { $set: { leaderId } } : { $unset: { leaderId: 1 } }, { returnDocument: 'after', runValidators: true })
            .lean()
            .exec();
        if (!saved)
            throw new NotFoundException('Sprint not found.');
        return saved;
    }
    async addImage(ownerId, projectId, sprintId, file) {
        const scope = {
            _id: objectId(sprintId, 'itemId'),
            ownerId: objectId(ownerId),
            projectId: await this.projectsService.requireProject(ownerId, projectId),
        };
        const model = this.databaseService.SprintSchema;
        const target = await model.findOne(scope).select('images').lean().exec();
        return this.imageUploads.attach(file, target, (image, limit) => model
            .updateOne({ ...scope, [`images.${limit - 1}`]: { $exists: false } }, { $push: { images: image } })
            .exec());
    }
};
SprintsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService,
        ProjectsService,
        ImageUploadsService,
        SlackNotificationsService])
], SprintsService);
export { SprintsService };
//# sourceMappingURL=sprints.service.js.map