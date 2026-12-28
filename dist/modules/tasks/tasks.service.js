var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException, } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { ProjectsService } from '../projects/projects.service.js';
import { ImageUploadsService, } from '../image-uploads/image-uploads.service.js';
import { TASK_STATUSES } from '../../database/schema/task.schema.js';
import { assignableMembers } from '../workspaces/assignable-member.js';
import { objectBody, objectId, optionalChoice, optionalDate, optionalText, requiredText, validateDateOrder, } from '../../common/validation/request-fields.js';
import { SlackNotificationsService } from '../slack/slack-notifications.service.js';
import { lockPlanningProject, requireOpenSprint } from '../sprints/planning-lock.js';
import { recordScopeEvents, scopeEdits } from '../sprints/sprint-scope-events.js';
let TasksService = class TasksService {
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
        await this.projectsService.requireProject(ownerId, projectId);
        return this.databaseService.TaskSchema.find({
            ownerId: objectId(ownerId),
            projectId: objectId(projectId, 'projectId'),
        })
            .sort({ sprintId: 1, parentTaskId: 1, order: 1, createdAt: 1 })
            .lean()
            .exec();
    }
    async create(ownerId, projectId, body) {
        await this.projectsService.requireProject(ownerId, projectId);
        const owner = objectId(ownerId);
        const project = objectId(projectId);
        const created = await this.databaseService.TaskSchema.db.transaction(async (session) => {
            await lockPlanningProject(this.databaseService, owner, project, session);
            return this.createTask(owner, project, body, session);
        });
        await this.slack.enqueue(owner, project, [{ kind: 'task', itemId: created._id }]);
        return created;
    }
    async createTask(ownerId, projectId, body, session) {
        const input = objectBody(body);
        const startDate = optionalDate(input.startDate, 'startDate');
        const endDate = optionalDate(input.endDate, 'endDate');
        validateDateOrder(startDate, endDate);
        let sprintId;
        let parentTaskId;
        let parentSprintId;
        if (input.parentTaskId !== undefined &&
            input.parentTaskId !== null &&
            input.parentTaskId !== '') {
            parentTaskId = objectId(input.parentTaskId, 'parentTaskId');
            const parent = await this.databaseService.TaskSchema.findOne({
                _id: parentTaskId,
                ownerId,
                projectId,
                parentTaskId: { $exists: false },
            })
                .select('sprintId')
                .session(session)
                .exec();
            if (!parent)
                throw new BadRequestException('parentTaskId must refer to a task in this project.');
            parentSprintId = parent.sprintId;
        }
        if (input.sprintId !== undefined &&
            input.sprintId !== null &&
            input.sprintId !== '') {
            sprintId = objectId(input.sprintId, 'sprintId');
            if (parentTaskId && !parentSprintId?.equals(sprintId)) {
                throw new BadRequestException('A subtask must stay in its parent task sprint.');
            }
        }
        else if (parentSprintId) {
            sprintId = parentSprintId;
        }
        else if (!parentTaskId && input.sprintId !== null) {
            throw new BadRequestException('sprintId is required for tasks and is inherited by subtasks.');
        }
        if (sprintId)
            await requireOpenSprint(this.databaseService, ownerId, projectId, sprintId, session);
        const status = optionalChoice(input.status, 'status', TASK_STATUSES, 'todo');
        const priority = optionalChoice(input.priority, 'priority', ['low', 'medium', 'high'], 'medium');
        const siblings = await this.databaseService.TaskSchema.findOne({
            ownerId,
            projectId,
            sprintId: sprintId ?? null,
            ...(parentTaskId
                ? { parentTaskId }
                : { parentTaskId: { $exists: false } }),
        })
            .sort({ order: -1, createdAt: -1 })
            .select('order')
            .session(session)
            .lean()
            .exec();
        const [created] = await this.databaseService.TaskSchema.create([{
                ownerId,
                projectId,
                ...(sprintId ? { sprintId } : {}),
                ...(parentTaskId ? { parentTaskId } : {}),
                title: requiredText(input.title, 'title', 160),
                description: optionalText(input.description, 'description', 4000),
                status,
                priority,
                ...(startDate && { startDate }),
                ...(endDate && { endDate, dueDate: endDate }),
                order: (siblings?.order ?? -1) + 1,
            }], { session });
        if (sprintId && !parentTaskId)
            await recordScopeEvents(this.databaseService, { ownerId, projectId }, sprintId, [
                { kind: 'added', taskId: String(created._id), title: created.title },
            ], session);
        return created;
    }
    async update(ownerId, projectId, taskId, body, actor = ownerId) {
        const sourceProjectId = await this.projectsService.requireProject(ownerId, projectId);
        const input = objectBody(body);
        const ownerObjectId = objectId(ownerId, 'ownerId');
        const taskObjectId = objectId(taskId, 'taskId');
        const sourceTask = await this.databaseService.TaskSchema.findOne({
            _id: taskObjectId,
            ownerId: ownerObjectId,
            projectId: sourceProjectId,
        })
            .lean()
            .exec();
        if (!sourceTask)
            throw new NotFoundException('Task not found.');
        const assigned = actor !== ownerId;
        const actorId = objectId(actor, 'actorId');
        if (assigned) {
            if (!sourceTask.assigneeIds?.some((id) => id.equals(actorId)))
                throw new ForbiddenException('Only the project owner or an assignee can edit this task.');
            const fields = ['title', 'description', 'priority', 'status', 'statusReason', 'expectedStatus', 'startDate', 'endDate'];
            if (Object.keys(input).some((key) => !fields.includes(key)))
                throw new ForbiddenException('Only the project owner can change assignments, placement or planning.');
        }
        const update = {};
        if (input.title !== undefined)
            update.title = requiredText(input.title, 'title', 160);
        if (input.priority !== undefined)
            update.priority = optionalChoice(input.priority, 'priority', ['low', 'medium', 'high'], 'medium');
        if (input.status !== undefined)
            update.status = optionalChoice(input.status, 'status', TASK_STATUSES, 'todo');
        const statusChange = update.status === undefined
            ? undefined
            : await this.statusChange(sourceTask.status, update.status, input, actor);
        if (input.description !== undefined)
            update.description = optionalText(input.description, 'description', 4000);
        if (input.commitment !== undefined)
            update.commitment = optionalChoice(input.commitment, 'commitment', ['committed', 'stretch'], 'committed');
        if (input.order !== undefined) {
            if (typeof input.order !== 'number' ||
                !Number.isSafeInteger(input.order) ||
                input.order < 0) {
                throw new BadRequestException('order must be a non-negative integer.');
            }
            update.order = input.order;
        }
        const unset = {};
        if (input.estimateHours === null)
            unset.estimateHours = 1;
        else if (input.estimateHours !== undefined) {
            const hours = input.estimateHours;
            if (typeof hours !== 'number' || !Number.isFinite(hours) || hours < 0.25 || hours > 1000)
                throw new BadRequestException('Estimate must be between 0.25 and 1,000 hours.');
            update.estimateHours = hours;
        }
        if (input.startDate !== undefined || input.endDate !== undefined) {
            const startDate = input.startDate === undefined
                ? sourceTask.startDate
                : optionalDate(input.startDate, 'startDate');
            const endDate = input.endDate === undefined
                ? (sourceTask.endDate ?? sourceTask.dueDate)
                : optionalDate(input.endDate, 'endDate');
            validateDateOrder(startDate, endDate);
            if (input.startDate !== undefined) {
                if (startDate)
                    update.startDate = startDate;
                else
                    unset.startDate = 1;
            }
            if (input.endDate !== undefined) {
                if (endDate) {
                    update.endDate = endDate;
                    update.dueDate = endDate;
                }
                else {
                    unset.endDate = 1;
                    unset.dueDate = 1;
                }
            }
        }
        const hasProjectChange = input.projectId !== undefined;
        const hasSprintChange = input.sprintId !== undefined;
        const hasParentChange = Object.prototype.hasOwnProperty.call(input, 'parentTaskId');
        const placementChanged = hasProjectChange || hasSprintChange || hasParentChange;
        const destinationProjectId = hasProjectChange
            ? objectId(input.projectId, 'projectId')
            : sourceProjectId;
        if (!destinationProjectId.equals(sourceProjectId)) {
            await this.projectsService.requireProject(ownerId, destinationProjectId.toString());
        }
        let destinationParentId;
        if (hasParentChange &&
            input.parentTaskId !== null &&
            input.parentTaskId !== '') {
            destinationParentId = objectId(input.parentTaskId, 'parentTaskId');
        }
        else if (!hasParentChange &&
            destinationProjectId.equals(sourceProjectId)) {
            destinationParentId = sourceTask.parentTaskId;
        }
        let destinationSprintId = sourceTask.sprintId;
        if (placementChanged && destinationParentId) {
            if (destinationParentId.equals(taskObjectId)) {
                throw new BadRequestException('A task cannot be its own parent.');
            }
            const parent = await this.databaseService.TaskSchema.findOne({
                _id: destinationParentId,
                ownerId: ownerObjectId,
                projectId: destinationProjectId,
                parentTaskId: { $exists: false },
            })
                .select('sprintId')
                .lean()
                .exec();
            if (!parent)
                throw new BadRequestException('parentTaskId must refer to a top-level task in the destination project.');
            if (input.sprintId !== undefined &&
                (input.sprintId === null ? Boolean(parent.sprintId) : !objectId(input.sprintId, 'sprintId').equals(parent.sprintId))) {
                throw new BadRequestException('A subtask must stay in its parent task sprint.');
            }
            const children = await this.databaseService.TaskSchema.exists({
                parentTaskId: taskObjectId,
                ownerId: ownerObjectId,
                projectId: sourceProjectId,
            });
            if (children)
                throw new BadRequestException('Move the subtasks before making this task a subtask.');
            destinationSprintId = parent.sprintId;
        }
        else if (placementChanged) {
            if (input.sprintId !== undefined) {
                destinationSprintId = input.sprintId === null ? undefined : objectId(input.sprintId, 'sprintId');
            }
            else if (!destinationProjectId.equals(sourceProjectId)) {
                throw new BadRequestException('sprintId is required when moving a task to another project.');
            }
            const sprint = !destinationSprintId || await this.databaseService.SprintSchema.exists({
                _id: destinationSprintId,
                ownerId: ownerObjectId,
                projectId: destinationProjectId,
            });
            if (!sprint)
                throw new BadRequestException('sprintId must belong to the destination project.');
        }
        if (placementChanged) {
            update.projectId = destinationProjectId;
            if (destinationSprintId)
                update.sprintId = destinationSprintId;
            else if (sourceTask.sprintId)
                unset.sprintId = 1;
            if (destinationParentId)
                update.parentTaskId = destinationParentId;
        }
        if (!Object.keys(update).length && !Object.keys(unset).length)
            throw new BadRequestException('Provide a task field or placement to update.');
        const clearParent = placementChanged &&
            !destinationParentId &&
            Boolean(sourceTask.parentTaskId);
        if (clearParent)
            unset.parentTaskId = 1;
        const mongoUpdate = {
            $set: update,
            ...(Object.keys(unset).length && { $unset: unset }),
            ...(statusChange && { $push: { statusHistory: statusChange } }),
        };
        const model = this.databaseService.TaskSchema;
        const persist = async (session) => {
            const task = await model
                .findOneAndUpdate({
                _id: taskObjectId,
                ownerId: ownerObjectId,
                projectId: sourceProjectId,
                ...(assigned && { assigneeIds: actorId }),
                ...(update.status !== undefined && { status: sourceTask.status ?? null }),
                ...(input.startDate !== undefined &&
                    input.endDate === undefined && {
                    endDate: sourceTask.endDate ?? null,
                    dueDate: sourceTask.dueDate ?? null,
                }),
                ...(input.endDate !== undefined &&
                    input.startDate === undefined && {
                    startDate: sourceTask.startDate ?? null,
                }),
                ...(session && {
                    parentTaskId: sourceTask.parentTaskId ?? { $exists: false },
                    sprintId: sourceTask.sprintId ?? { $exists: false },
                }),
            }, mongoUpdate, { returnDocument: 'after', runValidators: true, ...(session && { session }) })
                .lean()
                .exec();
            if (!task && (assigned || update.status !== undefined))
                throw new ConflictException('The task changed. Refresh the project and try again.');
            if (!task)
                throw new NotFoundException('Task not found.');
            if (session && moveChildren) {
                await model
                    .updateMany({
                    parentTaskId: taskObjectId,
                    ownerId: ownerObjectId,
                    projectId: sourceProjectId,
                }, {
                    $set: {
                        projectId: destinationProjectId,
                        ...(destinationSprintId && { sprintId: destinationSprintId }),
                    },
                    ...(!destinationSprintId && { $unset: { sprintId: 1 } }),
                }, { session, runValidators: true })
                    .exec();
            }
            return task;
        };
        const moveChildren = !sourceTask.parentTaskId &&
            placementChanged &&
            (!destinationProjectId.equals(sourceProjectId) ||
                String(destinationSprintId ?? '') !== String(sourceTask.sprintId ?? ''));
        const scopeEdited = input.estimateHours !== undefined || input.commitment !== undefined;
        if (!placementChanged && !scopeEdited)
            return persist();
        return model.db.transaction(async (session) => {
            await lockPlanningProject(this.databaseService, ownerObjectId, sourceProjectId, session);
            if (!destinationProjectId.equals(sourceProjectId)) {
                await lockPlanningProject(this.databaseService, ownerObjectId, destinationProjectId, session);
                const scope = { ownerId: ownerObjectId, projectId: sourceProjectId };
                const children = await model.find({ ...scope, parentTaskId: taskObjectId }).select('_id').session(session).lean();
                const movedIds = [taskObjectId, ...children.map(({ _id }) => _id)];
                const linked = await model.exists({ ...scope, $or: [
                        { _id: { $in: movedIds }, 'dependencies.0': { $exists: true } },
                        { 'dependencies.taskId': { $in: movedIds } },
                    ] }).session(session).exec();
                if (linked)
                    throw new ConflictException('Remove task dependencies before moving linked work to another project.');
            }
            if (destinationSprintId)
                await requireOpenSprint(this.databaseService, ownerObjectId, destinationProjectId, destinationSprintId, session);
            if (destinationParentId) {
                const parent = await model.exists({ _id: destinationParentId, ownerId: ownerObjectId, projectId: destinationProjectId,
                    sprintId: destinationSprintId ?? null, parentTaskId: null }).session(session).exec();
                if (!parent)
                    throw new ConflictException('The parent task moved. Reload and try again.');
            }
            if (scopeEdited && !await model.exists({
                _id: taskObjectId, ownerId: ownerObjectId, projectId: sourceProjectId,
                estimateHours: sourceTask.estimateHours ?? null, commitment: sourceTask.commitment ?? null,
            }).session(session).exec())
                throw new ConflictException('The task plan changed. Reload and try again.');
            const saved = await persist(session);
            const sameScope = !sourceTask.parentTaskId && !destinationParentId && destinationProjectId.equals(sourceProjectId) &&
                String(sourceTask.sprintId ?? '') === String(destinationSprintId ?? '');
            const identity = { taskId: taskId.toLowerCase(), title: saved.title };
            if (sameScope) {
                await recordScopeEvents(this.databaseService, { ownerId: ownerObjectId, projectId: sourceProjectId }, sourceTask.sprintId, scopeEdits({ id: identity.taskId, title: identity.title, estimateHours: sourceTask.estimateHours, commitment: sourceTask.commitment }, unset.estimateHours ? null : update.estimateHours, update.commitment), session);
            }
            else {
                if (!sourceTask.parentTaskId)
                    await recordScopeEvents(this.databaseService, { ownerId: ownerObjectId, projectId: sourceProjectId }, sourceTask.sprintId, [{ ...identity, kind: 'removed' }], session);
                if (!destinationParentId)
                    await recordScopeEvents(this.databaseService, { ownerId: ownerObjectId, projectId: destinationProjectId }, destinationSprintId, [{ ...identity, kind: 'added' }], session);
            }
            return saved;
        });
    }
    async assign(owner, project, task, value) {
        const projectId = await this.projectsService.requireProject(owner, project);
        const ownerId = objectId(owner);
        const assigneeIds = await assignableMembers(this.databaseService, owner, String(projectId), objectBody(value).assigneeIds);
        const updatedAt = new Date();
        const previous = await this.databaseService.TaskSchema.findOneAndUpdate({ _id: objectId(task, 'taskId'), ownerId, projectId }, { $set: { assigneeIds, updatedAt } }, { returnDocument: 'before', runValidators: true, timestamps: false })
            .lean()
            .exec();
        if (!previous)
            throw new NotFoundException('Task not found.');
        const prior = new Set(previous.assigneeIds?.map(String));
        const added = assigneeIds.filter((id) => !prior.has(String(id)));
        if (added.length) {
            await this.slack.enqueue(ownerId, projectId, [
                { kind: 'assignment', itemId: previous._id, assigneeIds: added },
            ]);
        }
        return { ...previous, assigneeIds, updatedAt, version: (previous.version ?? 0) + 1 };
    }
    async statusChange(storedStatus, toStatus, input, actor) {
        const fromStatus = storedStatus ?? 'todo';
        if (input.expectedStatus !== undefined && input.expectedStatus !== fromStatus)
            throw new ConflictException('The task status changed. Refresh the project and try again.');
        if (fromStatus === toStatus)
            return undefined;
        const wasInProgress = fromStatus === 'progress' || fromStatus === 'in-progress';
        const needsReason = fromStatus === 'done' || (wasInProgress && toStatus !== 'progress' && toStatus !== 'in-progress');
        const reason = needsReason
            ? requiredText(input.statusReason, 'Status change reason', 1000)
            : optionalText(input.statusReason, 'Status change reason', 1000);
        const actorId = objectId(actor, 'actorId');
        const user = await this.databaseService.UserSchema.findById(actorId).select('name').lean().exec();
        if (!user)
            throw new NotFoundException('User not found.');
        return { actorId, actorName: user.name, fromStatus, toStatus, ...(reason && { reason }), createdAt: new Date() };
    }
    async editableTask(ownerId, projectId, taskId, actor) {
        const scope = {
            _id: objectId(taskId, 'taskId'),
            ownerId: objectId(ownerId),
            projectId: await this.projectsService.requireProject(ownerId, projectId),
            ...(actor !== ownerId && { assigneeIds: objectId(actor, 'actorId') }),
        };
        const target = await this.databaseService.TaskSchema.findOne(scope).select('images').lean().exec();
        if (!target) {
            if (actor !== ownerId)
                throw new ForbiddenException('Only the project owner or an assignee can edit this task.');
            throw new NotFoundException('Task not found.');
        }
        return { scope, target };
    }
    async addComment(ownerId, projectId, taskId, body, actorId = ownerId) {
        const { scope } = await this.editableTask(ownerId, projectId, taskId, actorId);
        const input = objectBody(body);
        const text = requiredText(input.body, 'body', 2000);
        const userObjectId = objectId(actorId, 'userId');
        const user = await this.databaseService.UserSchema.findById(userObjectId)
            .select('name email')
            .lean()
            .exec();
        if (!user)
            throw new NotFoundException('User not found.');
        const task = await this.databaseService.TaskSchema.findOneAndUpdate(scope, {
            $push: {
                comments: {
                    userId: userObjectId,
                    authorName: user.name || user.email,
                    body: text,
                    createdAt: new Date(),
                },
            },
        }, { returnDocument: 'after', runValidators: true })
            .lean()
            .exec();
        if (!task)
            throw new NotFoundException('Task not found.');
        return task.comments.at(-1);
    }
    async addImage(ownerId, projectId, taskId, file, actor = ownerId) {
        const { scope, target } = await this.editableTask(ownerId, projectId, taskId, actor);
        const model = this.databaseService.TaskSchema;
        return this.imageUploads.attach(file, target, (image, limit) => model
            .updateOne({ ...scope, [`images.${limit - 1}`]: { $exists: false } }, { $push: { images: image } })
            .exec());
    }
};
TasksService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService,
        ProjectsService,
        ImageUploadsService,
        SlackNotificationsService])
], TasksService);
export { TasksService };
//# sourceMappingURL=tasks.service.js.map