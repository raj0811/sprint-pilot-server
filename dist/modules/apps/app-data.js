import { BadRequestException, PayloadTooLargeException } from '@nestjs/common';
import { objectBody } from '../../common/validation/request-fields.js';
import { excalidrawScene } from '../canvases/excalidraw-scene.js';
export const MAX_NOTE_LENGTH = 100_000;
export const MAX_SHEET_BYTES = 512 * 1024;
export const EVENT_COLORS = ['blue', 'green', 'red', 'yellow', 'purple', 'gray'];
const cellName = /^[A-Z]([1-9]\d?|1\d\d|200)$/;
function text(value, field, max) {
    if (value === undefined)
        return '';
    if (typeof value !== 'string' || value.length > max)
        throw new BadRequestException(`${field} must be at most ${max} characters.`);
    return value;
}
function sheet(input) {
    const cells = {};
    for (const [name, value] of Object.entries(objectBody(input.cells ?? {}))) {
        if (!cellName.test(name))
            throw new BadRequestException('Cells must be between A1 and Z200.');
        const content = text(value, name, 1000);
        if (content)
            cells[name] = content;
    }
    if (Buffer.byteLength(JSON.stringify(cells)) > MAX_SHEET_BYTES)
        throw new PayloadTooLargeException('This spreadsheet is too large to save.');
    return { cells };
}
function moment(value, field, allDay) {
    const pattern = allDay
        ? /^\d{4}-\d{2}-\d{2}$/
        : /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{3})?)?Z$/;
    if (typeof value === 'string' && pattern.test(value)) {
        const date = new Date(value);
        if (!Number.isNaN(date.getTime()) && date.toISOString().startsWith(value.slice(0, 10)))
            return allDay ? value : date.toISOString();
    }
    throw new BadRequestException(`${field} is not a valid ${allDay ? 'date' : 'UTC time'}.`);
}
function event(input) {
    if (typeof input.allDay !== 'boolean')
        throw new BadRequestException('allDay must be true or false.');
    const start = moment(input.start, 'start', input.allDay);
    const end = moment(input.end, 'end', input.allDay);
    if (end < start)
        throw new BadRequestException('end must not be before start.');
    const color = input.color ?? 'blue';
    if (typeof color !== 'string' || !EVENT_COLORS.includes(color))
        throw new BadRequestException(`color must be one of: ${EVENT_COLORS.join(', ')}.`);
    return {
        allDay: input.allDay,
        start,
        end,
        color,
        location: text(input.location, 'location', 200),
        description: text(input.description, 'description', 5000),
    };
}
export function appData(kind, value) {
    const input = objectBody(value);
    if (kind === 'note')
        return { text: text(input.text, 'text', MAX_NOTE_LENGTH) };
    if (kind === 'sheet')
        return sheet(input);
    if (kind === 'event')
        return event(input);
    return input.scene === undefined ? {} : { scene: excalidrawScene(input.scene) };
}
//# sourceMappingURL=app-data.js.map