import { CanvasesService } from './canvases.service.js';
type Shape = 'rectangle' | 'ellipse' | 'diamond';
export type CanvasPlan = {
    direction: 'right' | 'down';
    nodes: {
        id: string;
        label: string;
        shape: Shape;
    }[];
    edges: {
        from: string;
        to: string;
        label: string;
    }[];
};
export declare class CanvasDraftsService {
    private readonly canvases;
    private readonly lastRequest;
    constructor(canvases: CanvasesService);
    draft(owner: string, project: string, scope: string, parent: string, id: string, value: unknown): Promise<{
        skeleton: Record<string, unknown>[];
        shapes: number;
        arrows: number;
    }>;
}
export {};
