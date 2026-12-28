export function layoutSkeleton(plan) {
    const size = (shape) => shape === 'diamond'
        ? { width: 220, height: 120 }
        : { width: 200, height: 80 };
    const GAP_MAIN = 140;
    const GAP_CROSS = 50;
    const level = new Map();
    const outgoing = new Map(plan.nodes.map((node) => [node.id, []]));
    const hasIncoming = new Set();
    for (const edge of plan.edges) {
        outgoing.get(edge.from).push(edge.to);
        hasIncoming.add(edge.to);
    }
    const walk = (start) => {
        level.set(start, 0);
        const queue = [start];
        while (queue.length) {
            const id = queue.shift();
            for (const next of outgoing.get(id)) {
                if (level.has(next))
                    continue;
                level.set(next, level.get(id) + 1);
                queue.push(next);
            }
        }
    };
    for (const node of plan.nodes)
        if (!hasIncoming.has(node.id) && !level.has(node.id))
            walk(node.id);
    for (const node of plan.nodes)
        if (!level.has(node.id))
            walk(node.id);
    const levels = [];
    for (const node of plan.nodes)
        (levels[level.get(node.id)] ??= []).push(node.id);
    const shapeOf = new Map(plan.nodes.map((node) => [node.id, node.shape]));
    const across = plan.direction === 'right';
    const position = new Map();
    let main = 0;
    for (const ids of levels.filter(Boolean)) {
        const sizes = ids.map((id) => size(shapeOf.get(id)));
        const depth = Math.max(...sizes.map((item) => (across ? item.width : item.height)));
        const span = sizes.reduce((sum, item) => sum + (across ? item.height : item.width), 0) +
            GAP_CROSS * (ids.length - 1);
        let cross = -span / 2;
        ids.forEach((id, index) => {
            const { width, height } = sizes[index];
            const x = across ? main + (depth - width) / 2 : cross;
            const y = across ? cross : main + (depth - height) / 2;
            position.set(id, { x: Math.round(x), y: Math.round(y), width, height });
            cross += (across ? height : width) + GAP_CROSS;
        });
        main += depth + GAP_MAIN;
    }
    const palette = ['#e5dbff', '#d3f9d8', '#ffe8cc', '#d0ebff', '#fcc2d7'];
    const shapes = plan.nodes.map((node) => {
        const box = position.get(node.id);
        return {
            type: node.shape,
            id: `ai-${node.id}`,
            ...box,
            backgroundColor: node.shape === 'diamond'
                ? '#fff3bf'
                : palette[level.get(node.id) % palette.length],
            fillStyle: 'solid',
            strokeColor: '#1e1e1e',
            roundness: node.shape === 'rectangle' ? { type: 3 } : null,
            label: { text: node.label, fontSize: 18 },
        };
    });
    const arrows = plan.edges.map((edge) => {
        const from = position.get(edge.from);
        return {
            type: 'arrow',
            x: across ? from.x + from.width : from.x + from.width / 2,
            y: across ? from.y + from.height / 2 : from.y + from.height,
            strokeColor: '#495057',
            start: { id: `ai-${edge.from}` },
            end: { id: `ai-${edge.to}` },
            ...(edge.label ? { label: { text: edge.label, fontSize: 14 } } : {}),
        };
    });
    return [...shapes, ...arrows];
}
//# sourceMappingURL=canvas-layout.js.map