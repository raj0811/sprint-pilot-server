import { Schema as MongoSchema, Types } from 'mongoose';
export declare const CANVAS_SCOPES: readonly ["project", "sprint", "task"];
export type CanvasScope = (typeof CANVAS_SCOPES)[number];
export type CanvasPoint = {
    x: number;
    y: number;
};
export type CanvasElement = CanvasPoint & {
    id: string;
    kind: 'rectangle' | 'ellipse' | 'arrow' | 'pen' | 'text';
    w: number;
    h: number;
    text?: string;
    points?: CanvasPoint[];
};
export declare class Canvas {
    ownerId: Types.ObjectId;
    scope: CanvasScope;
    scopeId: Types.ObjectId;
    title: string;
    elements: CanvasElement[];
    scene?: Record<string, unknown>;
    previewSvg: string;
    revision: number;
}
export declare const CanvasSchemaDefinition: MongoSchema<Canvas, import("mongoose").Model<Canvas, any, any, any, any, any, Canvas & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Canvas, import("mongoose").Document<unknown, {}, Canvas, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Canvas & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Canvas, import("mongoose").Document<unknown, {}, Canvas, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Canvas & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    scope?: import("mongoose").SchemaDefinitionProperty<"sprint" | "task" | "project", Canvas, import("mongoose").Document<unknown, {}, Canvas, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Canvas & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    scopeId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Canvas, import("mongoose").Document<unknown, {}, Canvas, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Canvas & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    title?: import("mongoose").SchemaDefinitionProperty<string, Canvas, import("mongoose").Document<unknown, {}, Canvas, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Canvas & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    elements?: import("mongoose").SchemaDefinitionProperty<CanvasElement[], Canvas, import("mongoose").Document<unknown, {}, Canvas, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Canvas & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    scene?: import("mongoose").SchemaDefinitionProperty<Record<string, unknown> | undefined, Canvas, import("mongoose").Document<unknown, {}, Canvas, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Canvas & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    previewSvg?: import("mongoose").SchemaDefinitionProperty<string, Canvas, import("mongoose").Document<unknown, {}, Canvas, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Canvas & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    revision?: import("mongoose").SchemaDefinitionProperty<number, Canvas, import("mongoose").Document<unknown, {}, Canvas, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Canvas & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, Canvas>;
