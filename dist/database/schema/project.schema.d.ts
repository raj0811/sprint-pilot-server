import { Types } from 'mongoose';
import { ProjectFeature } from './project-feature.schema.js';
import { ImageAttachment } from './attachment.schema.js';
import { SlackProjectSettings } from './slack.schema.js';
export declare class ProjectLink {
    _id: Types.ObjectId;
    label: string;
    url: string;
    icon?: string;
    iconColor?: string;
}
export declare class Project {
    ownerId: Types.ObjectId;
    name: string;
    description: string;
    links?: ProjectLink[];
    features: ProjectFeature[];
    sprintOrder?: Types.ObjectId[];
    logo?: ImageAttachment;
    slack?: SlackProjectSettings;
    deletedAt?: Date;
    planningRevision?: number;
}
export declare const ProjectSchemaDefinition: import("mongoose").Schema<Project, import("mongoose").Model<Project, any, any, any, any, any, Project & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Project, import("mongoose").Document<unknown, {}, Project, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Project & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Project, import("mongoose").Document<unknown, {}, Project, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    name?: import("mongoose").SchemaDefinitionProperty<string, Project, import("mongoose").Document<unknown, {}, Project, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Project, import("mongoose").Document<unknown, {}, Project, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    links?: import("mongoose").SchemaDefinitionProperty<ProjectLink[] | undefined, Project, import("mongoose").Document<unknown, {}, Project, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    features?: import("mongoose").SchemaDefinitionProperty<ProjectFeature[], Project, import("mongoose").Document<unknown, {}, Project, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    sprintOrder?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId[] | undefined, Project, import("mongoose").Document<unknown, {}, Project, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    logo?: import("mongoose").SchemaDefinitionProperty<ImageAttachment | undefined, Project, import("mongoose").Document<unknown, {}, Project, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    slack?: import("mongoose").SchemaDefinitionProperty<SlackProjectSettings | undefined, Project, import("mongoose").Document<unknown, {}, Project, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    deletedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, Project, import("mongoose").Document<unknown, {}, Project, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    planningRevision?: import("mongoose").SchemaDefinitionProperty<number | undefined, Project, import("mongoose").Document<unknown, {}, Project, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Project & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, Project>;
