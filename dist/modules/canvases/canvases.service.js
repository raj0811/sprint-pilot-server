var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { objectBody, objectId, requiredText, } from '../../common/validation/request-fields.js';
import { ProjectsService } from '../projects/projects.service.js';
import { canvasElements } from './canvas-elements.js';
import { excalidrawScene } from './excalidraw-scene.js';
let CanvasesService = class CanvasesService {
    database;
    projects;
    constructor(database, projects) {
        this.database = database;
        this.projects = projects;
    }
    async parent(userId, project, scope, id) {
        if (scope !== 'project' && scope !== 'sprint' && scope !== 'task') {
            throw new NotFoundException('Canvas parent not found.');
        }
        const projectId = await this.projects.requireProject(userId, project);
        const ownerId = objectId(userId);
        const scopeId = objectId(id, 'scopeId');
        const filter = { _id: scopeId, ownerId, projectId };
        const exists = scope === 'project'
            ? projectId.equals(scopeId)
            : scope === 'sprint'
                ? await this.database.SprintSchema.exists(filter)
                : await this.database.TaskSchema.exists(filter);
        if (!exists)
            throw new NotFoundException('Canvas parent not found.');
        return { ownerId, scope, scopeId };
    }
    async list(userId, project, scope, id) {
        const parent = await this.parent(userId, project, scope, id);
        return this.database.CanvasSchema.find(parent)
            .select('title updatedAt revision previewSvg')
            .sort({ updatedAt: -1, _id: -1 })
            .lean()
            .exec();
    }
    async create(userId, project, scope, id, body) {
        const parent = await this.parent(userId, project, scope, id);
        const title = requiredText(objectBody(body).title, 'Title', 100);
        const created = await this.database.CanvasSchema.create({
            ...parent,
            title,
            elements: [],
            revision: 0,
        });
        return {
            _id: created._id,
            title: created.title,
            elements: created.elements,
            revision: created.revision,
        };
    }
    async get(userId, project, scope, id, canvasId) {
        const parent = await this.parent(userId, project, scope, id);
        const canvas = await this.database.CanvasSchema.findOne({
            ...parent,
            _id: objectId(canvasId, 'canvasId'),
        })
            .lean()
            .exec();
        if (!canvas)
            throw new NotFoundException('Canvas not found.');
        return canvas;
    }
    async save(userId, project, scope, id, canvasId, body) {
        const parent = await this.parent(userId, project, scope, id);
        const { title, elements, revision, scene, previewSvg } = objectBody(body);
        if (typeof revision !== 'number' ||
            !Number.isSafeInteger(revision) ||
            revision < 0) {
            throw new BadRequestException('A valid canvas revision is required.');
        }
        const filter = { ...parent, _id: objectId(canvasId, 'canvasId') };
        const drawing = scene === undefined
            ? { elements: canvasElements(elements) }
            : {
                scene: excalidrawScene(scene),
                previewSvg: typeof previewSvg === 'string' &&
                    previewSvg.length <= 400_000 &&
                    /^<svg[\s>]/.test(previewSvg)
                    ? previewSvg
                    : '',
            };
        const canvas = await this.database.CanvasSchema.findOneAndUpdate({ ...filter, revision }, {
            $set: {
                title: requiredText(title, 'Title', 100),
                ...drawing,
            },
            $inc: { revision: 1 },
        }, { returnDocument: 'after', runValidators: true })
            .lean()
            .exec();
        if (canvas)
            return canvas;
        if (!(await this.database.CanvasSchema.exists(filter)))
            throw new NotFoundException('Canvas not found.');
        throw new ConflictException('This canvas changed in another session. Reopen it to see the latest version.');
    }
    async remove(userId, project, scope, id, canvasId) {
        const parent = await this.parent(userId, project, scope, id);
        const result = await this.database.CanvasSchema.deleteOne({
            ...parent,
            _id: objectId(canvasId, 'canvasId'),
        }).exec();
        if (!result.deletedCount)
            throw new NotFoundException('Canvas not found.');
    }
};
CanvasesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService,
        ProjectsService])
], CanvasesService);
export { CanvasesService };
//# sourceMappingURL=canvases.service.js.map