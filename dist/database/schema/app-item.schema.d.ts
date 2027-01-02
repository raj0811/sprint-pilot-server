import { Schema as MongoSchema, Types } from 'mongoose';
export declare const APP_KINDS: readonly ["note", "sheet", "canvas", "event"];
export type AppKind = (typeof APP_KINDS)[number];
export declare class AppItem {
    ownerId: Types.ObjectId;
    kind: AppKind;
    title: string;
    data: Record<string, unknown>;
    revision: number;
}
export declare const AppItemSchemaDefinition: MongoSchema<AppItem, import("mongoose").Model<AppItem, any, any, any, any, any, AppItem & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, AppItem, import("mongoose").Document<unknown, {}, AppItem, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<AppItem & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, AppItem, import("mongoose").Document<unknown, {}, AppItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AppItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    kind?: import("mongoose").SchemaDefinitionProperty<"note" | "sheet" | "canvas" | "event", AppItem, import("mongoose").Document<unknown, {}, AppItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AppItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    title?: import("mongoose").SchemaDefinitionProperty<string, AppItem, import("mongoose").Document<unknown, {}, AppItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AppItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    data?: import("mongoose").SchemaDefinitionProperty<Record<string, unknown>, AppItem, import("mongoose").Document<unknown, {}, AppItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AppItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    revision?: import("mongoose").SchemaDefinitionProperty<number, AppItem, import("mongoose").Document<unknown, {}, AppItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AppItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, AppItem>;
