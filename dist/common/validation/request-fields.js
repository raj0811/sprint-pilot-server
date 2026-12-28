import { BadRequestException } from '@nestjs/common';
import { Types } from 'mongoose';
export function objectBody(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value))
        throw new BadRequestException('Request body must be an object.');
    return value;
}
export function requiredText(value, field, max) {
    if (typeof value !== 'string' || !value.trim() || value.trim().length > max)
        throw new BadRequestException(`${field} is required and must be at most ${max} characters.`);
    return value.trim();
}
export function optionalText(value, field, max) {
    if (value === undefined || value === null)
        return '';
    if (typeof value !== 'string' || value.trim().length > max)
        throw new BadRequestException(`${field} must be at most ${max} characters.`);
    return value.trim();
}
export function objectId(value, field = 'id') {
    if (typeof value !== 'string' || !/^[\da-f]{24}$/i.test(value))
        throw new BadRequestException(`${field} must be a valid identifier.`);
    return new Types.ObjectId(value);
}
export function optionalDate(value, field) {
    if (value === undefined || value === null || value === '')
        return undefined;
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value))
        throw new BadRequestException(`${field} must use YYYY-MM-DD format.`);
    const date = new Date(`${value}T00:00:00.000Z`);
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value)
        throw new BadRequestException(`${field} is not a valid date.`);
    return date;
}
export function validateDateOrder(startDate, endDate) {
    if (startDate && endDate && startDate > endDate) {
        throw new BadRequestException('endDate must be on or after startDate.');
    }
}
export function optionalChoice(value, field, choices, fallback) {
    if (value === undefined || value === null || value === '')
        return fallback;
    if (typeof value !== 'string' || !choices.includes(value))
        throw new BadRequestException(`${field} must be one of: ${choices.join(', ')}.`);
    return value;
}
//# sourceMappingURL=request-fields.js.map