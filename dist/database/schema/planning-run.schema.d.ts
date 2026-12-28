import { Schema as MongoSchema, Types } from 'mongoose';
export type PlanningResult = {
    projectId: string;
    sprintId?: string;
    taskId?: string;
};
export declare class PlanningRun {
    ownerId: Types.ObjectId;
    result: PlanningResult;
}
export declare const PlanningRunSchemaDefinition: MongoSchema<PlanningRun, import("mongoose").Model<PlanningRun, any, any, any, any, any, PlanningRun & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, PlanningRun, import("mongoose").Document<unknown, {}, PlanningRun, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<PlanningRun & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, PlanningRun, import("mongoose").Document<unknown, {}, PlanningRun, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlanningRun & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    result?: import("mongoose").SchemaDefinitionProperty<PlanningResult, PlanningRun, import("mongoose").Document<unknown, {}, PlanningRun, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlanningRun & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, PlanningRun>;
