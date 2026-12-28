import { Schema as MongooseSchema, Types } from 'mongoose';
export declare class ProjectFeatureComment {
    userId: Types.ObjectId;
    authorName: string;
    body: string;
    createdAt: Date;
}
export declare const ProjectFeatureCommentSchema: MongooseSchema<ProjectFeatureComment, import("mongoose").Model<ProjectFeatureComment, any, any, any, any, any, ProjectFeatureComment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ProjectFeatureComment, import("mongoose").Document<unknown, {}, ProjectFeatureComment, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<ProjectFeatureComment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    userId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, ProjectFeatureComment, import("mongoose").Document<unknown, {}, ProjectFeatureComment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProjectFeatureComment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    authorName?: import("mongoose").SchemaDefinitionProperty<string, ProjectFeatureComment, import("mongoose").Document<unknown, {}, ProjectFeatureComment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProjectFeatureComment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    body?: import("mongoose").SchemaDefinitionProperty<string, ProjectFeatureComment, import("mongoose").Document<unknown, {}, ProjectFeatureComment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProjectFeatureComment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, ProjectFeatureComment, import("mongoose").Document<unknown, {}, ProjectFeatureComment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProjectFeatureComment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, ProjectFeatureComment>;
export declare class ProjectFeature {
    _id: Types.ObjectId;
    title: string;
    description: string;
    completed: boolean;
    comments: ProjectFeatureComment[];
}
export declare const ProjectFeatureSchema: MongooseSchema<ProjectFeature, import("mongoose").Model<ProjectFeature, any, any, any, any, any, ProjectFeature & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ProjectFeature, import("mongoose").Document<unknown, {}, ProjectFeature, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<ProjectFeature & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    _id?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, ProjectFeature, import("mongoose").Document<unknown, {}, ProjectFeature, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProjectFeature & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    title?: import("mongoose").SchemaDefinitionProperty<string, ProjectFeature, import("mongoose").Document<unknown, {}, ProjectFeature, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProjectFeature & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, ProjectFeature, import("mongoose").Document<unknown, {}, ProjectFeature, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProjectFeature & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    completed?: import("mongoose").SchemaDefinitionProperty<boolean, ProjectFeature, import("mongoose").Document<unknown, {}, ProjectFeature, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProjectFeature & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    comments?: import("mongoose").SchemaDefinitionProperty<ProjectFeatureComment[], ProjectFeature, import("mongoose").Document<unknown, {}, ProjectFeature, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProjectFeature & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, ProjectFeature>;
