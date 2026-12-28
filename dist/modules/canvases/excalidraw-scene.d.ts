export declare const MAX_SCENE_BYTES: number;
export declare function excalidrawScene(value: unknown): {
    elements: {
        [x: string]: unknown;
    }[];
    files: Record<string, unknown>;
    viewBackgroundColor: string;
};
