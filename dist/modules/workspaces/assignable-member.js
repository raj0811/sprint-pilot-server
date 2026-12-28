import { BadRequestException } from '@nestjs/common';
import { objectId } from '../../common/validation/request-fields.js';
function projectMembership(projectId) {
    return { $or: [{ access: { $ne: 'project' } }, { [`projectAccess.${objectId(projectId)}`]: { $in: ['viewer', 'editor'] } }] };
}
export async function assignableMember(database, owner, projectId, value) {
    if (value === null || value === '')
        return null;
    const userId = objectId(value, 'Workspace member');
    const ownerId = objectId(owner);
    if (!userId.equals(ownerId) && !await database.WorkspaceMemberSchema.exists({ ownerId, userId, ...projectMembership(projectId) })) {
        throw new BadRequestException('Choose a member of this workspace.');
    }
    return userId;
}
export async function assignableMembers(database, owner, projectId, value) {
    if (!Array.isArray(value) || value.length > 500) {
        throw new BadRequestException('Choose up to 500 workspace members.');
    }
    const ownerId = objectId(owner);
    const userIds = [...new Map(value.map((id) => {
            const userId = objectId(id, 'Workspace member');
            return [String(userId), userId];
        })).values()];
    const teammates = userIds.filter((id) => !id.equals(ownerId));
    if (teammates.length && await database.WorkspaceMemberSchema.countDocuments({
        ownerId, userId: { $in: teammates }, ...projectMembership(projectId),
    }).exec() !== teammates.length)
        throw new BadRequestException('Choose members of this workspace.');
    return userIds;
}
//# sourceMappingURL=assignable-member.js.map