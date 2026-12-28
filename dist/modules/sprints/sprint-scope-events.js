export async function recordScopeEvents(database, scope, sprintId, events, session) {
    if (!sprintId || !events.length)
        return;
    const at = new Date();
    await database.SprintSchema.updateOne({ ...scope, _id: sprintId, status: 'active', baseline: { $exists: true } }, {
        $push: {
            scopeEvents: {
                $each: events.map((event) => ({ ...event, at })),
                $slice: -1000,
            },
        },
    }, { session, timestamps: false }).exec();
}
export function scopeEdits(item, estimate, commitment) {
    const events = [];
    const beforeEstimate = item.estimateHours ?? null;
    const beforeCommitment = item.commitment ?? 'committed';
    if (estimate !== undefined && estimate !== beforeEstimate)
        events.push({
            taskId: item.id,
            title: item.title,
            kind: 'estimate',
            before: beforeEstimate,
            after: estimate,
        });
    if (commitment !== undefined && commitment !== beforeCommitment)
        events.push({
            taskId: item.id,
            title: item.title,
            kind: 'commitment',
            before: beforeCommitment,
            after: commitment,
        });
    return events;
}
//# sourceMappingURL=sprint-scope-events.js.map