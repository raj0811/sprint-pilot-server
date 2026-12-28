import { Schema as MongooseSchema, Types } from 'mongoose';
import { ImageAttachment } from './attachment.schema.js';
export type SprintScopeRecord = {
    id: string;
    title: string;
    status: string;
    estimateHours: number | null;
    commitment: 'committed' | 'stretch';
};
export type SprintBaseline = {
    at: Date;
    goal: string;
    startDate?: Date;
    endDate?: Date;
    scope: SprintScopeRecord[];
};
export type SprintClosure = {
    at: Date;
    outcome: 'met' | 'partially-met' | 'missed';
    notes: string;
    scope: SprintScopeRecord[];
    destinationId: string | null;
};
export type SprintScopeEvent = {
    at: Date;
    kind: 'added' | 'removed' | 'estimate' | 'commitment';
    taskId: string;
    title: string;
    before?: string | number | null;
    after?: string | number | null;
};
export declare class SprintCapacity {
    userId: Types.ObjectId;
    hours: number;
    role?: string;
}
export declare class Sprint {
    version: number;
    ownerId: Types.ObjectId;
    projectId: Types.ObjectId;
    name: string;
    goal: string;
    status: string;
    startDate?: Date;
    endDate?: Date;
    leaderId?: Types.ObjectId;
    images: ImageAttachment[];
    capacity?: SprintCapacity[];
    baseline?: SprintBaseline;
    closure?: SprintClosure;
    scopeEvents?: SprintScopeEvent[];
}
export declare const SprintSchemaDefinition: MongooseSchema<Sprint, import("mongoose").Model<Sprint, any, any, any, any, any, Sprint & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    version?: import("mongoose").SchemaDefinitionProperty<number, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    projectId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    name?: import("mongoose").SchemaDefinitionProperty<string, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    goal?: import("mongoose").SchemaDefinitionProperty<string, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    startDate?: import("mongoose").SchemaDefinitionProperty<Date | undefined, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    endDate?: import("mongoose").SchemaDefinitionProperty<Date | undefined, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    leaderId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    images?: import("mongoose").SchemaDefinitionProperty<ImageAttachment[], Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    capacity?: import("mongoose").SchemaDefinitionProperty<SprintCapacity[] | undefined, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    baseline?: import("mongoose").SchemaDefinitionProperty<SprintBaseline | undefined, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    closure?: import("mongoose").SchemaDefinitionProperty<SprintClosure | undefined, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    scopeEvents?: import("mongoose").SchemaDefinitionProperty<SprintScopeEvent[] | undefined, Sprint, import("mongoose").Document<unknown, {}, Sprint, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sprint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, Sprint>;
