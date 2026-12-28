export function workspaceOwner(request) {
    return request.workspace?.ownerId ?? request.user.sub;
}
//# sourceMappingURL=authenticated-request.js.map