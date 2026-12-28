import { ConflictException, NotFoundException } from '@nestjs/common';
export async function lockPlanningProject(database, ownerId, projectId, session) {
    const result = await database.ProjectSchema.updateOne({ _id: projectId, ownerId, deletedAt: { $exists: false } }, { $inc: { planningRevision: 1 } }, { session, timestamps: false }).exec();
    if (!result.matchedCount)
        throw new NotFoundException('Project not found.');
}
export async function requireOpenSprint(database, ownerId, projectId, sprintId, session) {
    const sprint = await database.SprintSchema.exists({
        ownerId,
        projectId,
        _id: sprintId,
        status: { $ne: 'completed' },
    })
        .session(session)
        .exec();
    if (!sprint)
        throw new ConflictException('The destination sprint is closed or unavailable.');
}
//# sourceMappingURL=planning-lock.js.map