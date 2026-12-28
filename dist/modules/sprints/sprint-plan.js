import { BadRequestException } from '@nestjs/common';
export function scopeOf(tasks) {
    return tasks
        .filter((task) => !task.parentId)
        .map(({ id, title, status, estimateHours, commitment }) => ({
        id,
        title,
        status,
        estimateHours,
        commitment,
    }));
}
export function scopeChanges(baseline, current) {
    const original = new Map(baseline.map((item) => [item.id, item]));
    const latest = new Set(current.map((item) => item.id));
    return {
        added: current.filter(({ id }) => !original.has(id)),
        removed: baseline.filter(({ id }) => !latest.has(id)),
        estimates: current.flatMap(({ id, title, estimateHours }) => {
            const before = original.get(id);
            return before && before.estimateHours !== estimateHours
                ? [{ id, title, before: before.estimateHours, after: estimateHours }]
                : [];
        }),
        commitments: current.flatMap(({ id, title, commitment }) => {
            const before = original.get(id);
            return before && before.commitment !== commitment
                ? [{ id, title, before: before.commitment, after: commitment }]
                : [];
        }),
    };
}
export function capacityCheck(tasks, availability) {
    const available = new Map(availability.map(({ userId, hours }) => [userId, hours]));
    const rolesByUser = new Map(availability.map(({ userId, role }) => [userId, role]));
    const loads = new Map();
    const roots = tasks.filter((task) => !task.parentId);
    for (const task of roots) {
        for (const userId of task.assignees) {
            const load = loads.get(userId) ?? { committed: 0, stretch: 0 };
            load[task.commitment] +=
                (task.estimateHours ?? 0) / task.assignees.length;
            loads.set(userId, load);
        }
    }
    const people = [...new Set([...available.keys(), ...loads.keys()])]
        .sort()
        .map((userId) => ({
        userId,
        hours: available.get(userId) ?? null,
        role: rolesByUser.get(userId),
        ...(loads.get(userId) ?? { committed: 0, stretch: 0 }),
    }));
    const roleLoads = new Map();
    for (const { role, hours, committed, stretch } of people) {
        if (!role || hours === null)
            continue;
        const key = role.toLowerCase();
        const load = roleLoads.get(key) ?? {
            name: role,
            hours: 0,
            committed: 0,
            stretch: 0,
        };
        load.hours += hours;
        load.committed += committed;
        load.stretch += stretch;
        roleLoads.set(key, load);
    }
    return {
        people,
        roles: [...roleLoads.values()],
        unestimated: roots
            .filter((task) => task.estimateHours === null)
            .map(({ id }) => id),
        unassigned: roots
            .filter((task) => task.assignees.length === 0)
            .map(({ id }) => id),
        overloaded: people
            .filter(({ hours, committed }) => hours !== null && committed > hours)
            .map(({ userId }) => userId),
        stretchOverload: people
            .filter(({ hours, committed, stretch }) => hours !== null && committed <= hours && committed + stretch > hours)
            .map(({ userId }) => userId),
        missingAvailability: people
            .filter(({ userId, hours }) => loads.has(userId) && hours === null)
            .map(({ userId }) => userId),
    };
}
function reachable(start, graph) {
    const visited = new Set();
    const pending = [...(graph.get(start) ?? [])];
    while (pending.length) {
        const next = pending.pop();
        if (visited.has(next))
            continue;
        visited.add(next);
        pending.push(...(graph.get(next) ?? []));
    }
    return visited;
}
export function validateDependency(tasks, dependentId, prerequisiteId) {
    const graph = new Map(tasks.map(({ id, dependencies }) => [
        id,
        dependencies.map(({ taskId }) => taskId),
    ]));
    if (!graph.has(dependentId) || !graph.has(prerequisiteId))
        throw new BadRequestException('Both tasks must belong to this project.');
    if (dependentId === prerequisiteId ||
        reachable(prerequisiteId, graph).has(dependentId))
        throw new BadRequestException('This dependency would create a cycle.');
}
export function blockerImpact(tasks) {
    const byId = new Map(tasks.map((task) => [task.id, task]));
    const dependents = new Map();
    for (const item of tasks) {
        if (item.status === 'done')
            continue;
        for (const { taskId } of item.dependencies) {
            const linked = dependents.get(taskId) ?? [];
            linked.push(item.id);
            dependents.set(taskId, linked);
        }
    }
    return tasks.flatMap((item) => item.status === 'done'
        ? []
        : item.dependencies.flatMap((edge) => {
            const prerequisite = byId.get(edge.taskId);
            if (!prerequisite || prerequisite.status === 'done')
                return [];
            return [
                {
                    ...edge,
                    dependentId: item.id,
                    impactedIds: [item.id, ...reachable(item.id, dependents)],
                },
            ];
        }));
}
//# sourceMappingURL=sprint-plan.js.map