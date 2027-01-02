import type { AppKind } from '../../database/schema/app-item.schema.js';
export declare const MAX_NOTE_LENGTH = 100000;
export declare const MAX_SHEET_BYTES: number;
export declare const EVENT_COLORS: string[];
export declare function appData(kind: AppKind, value: unknown): Record<string, unknown>;
