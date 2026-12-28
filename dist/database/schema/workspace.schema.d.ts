import { Schema as MongoSchema, Types } from 'mongoose';
export type AccessRole = 'viewer' | 'editor';
export type WorkspaceRole = 'owner' | 'member' | AccessRole | 'project';
export declare class WorkspaceMember {
    ownerId: Types.ObjectId;
    userId: Types.ObjectId;
    teamIds: Types.ObjectId[];
    access?: AccessRole | 'project';
    projectAccess?: Record<string, AccessRole>;
    projectScopeUpdatedAt?: Date;
}
export declare const WorkspaceMemberSchema: MongoSchema<WorkspaceMember, import("mongoose").Model<WorkspaceMember, any, any, any, any, any, WorkspaceMember & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, WorkspaceMember, import("mongoose").Document<unknown, {}, WorkspaceMember, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceMember & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, WorkspaceMember, import("mongoose").Document<unknown, {}, WorkspaceMember, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceMember & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    userId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, WorkspaceMember, import("mongoose").Document<unknown, {}, WorkspaceMember, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceMember & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    teamIds?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId[], WorkspaceMember, import("mongoose").Document<unknown, {}, WorkspaceMember, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceMember & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    access?: import("mongoose").SchemaDefinitionProperty<"project" | AccessRole | undefined, WorkspaceMember, import("mongoose").Document<unknown, {}, WorkspaceMember, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceMember & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    projectAccess?: import("mongoose").SchemaDefinitionProperty<Record<string, AccessRole> | undefined, WorkspaceMember, import("mongoose").Document<unknown, {}, WorkspaceMember, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceMember & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    projectScopeUpdatedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, WorkspaceMember, import("mongoose").Document<unknown, {}, WorkspaceMember, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceMember & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, WorkspaceMember>;
export declare class WorkspaceTeam {
    ownerId: Types.ObjectId;
    name: string;
    nameKey: string;
}
export declare const WorkspaceTeamSchema: MongoSchema<WorkspaceTeam, import("mongoose").Model<WorkspaceTeam, any, any, any, any, any, WorkspaceTeam & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, WorkspaceTeam, import("mongoose").Document<unknown, {}, WorkspaceTeam, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceTeam & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, WorkspaceTeam, import("mongoose").Document<unknown, {}, WorkspaceTeam, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceTeam & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    name?: import("mongoose").SchemaDefinitionProperty<string, WorkspaceTeam, import("mongoose").Document<unknown, {}, WorkspaceTeam, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceTeam & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    nameKey?: import("mongoose").SchemaDefinitionProperty<string, WorkspaceTeam, import("mongoose").Document<unknown, {}, WorkspaceTeam, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceTeam & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, WorkspaceTeam>;
export declare class WorkspaceInvite {
    createdAt?: Date;
    ownerId: Types.ObjectId;
    email: string;
    tokenHash: string;
    teamId?: Types.ObjectId;
    projectId?: Types.ObjectId;
    projectIds?: Types.ObjectId[];
    access?: AccessRole;
    expiresAt: Date;
    acceptedBy?: Types.ObjectId;
}
export declare const WorkspaceInviteSchema: MongoSchema<WorkspaceInvite, import("mongoose").Model<WorkspaceInvite, any, any, any, any, any, WorkspaceInvite & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, WorkspaceInvite, import("mongoose").Document<unknown, {}, WorkspaceInvite, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceInvite & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, WorkspaceInvite, import("mongoose").Document<unknown, {}, WorkspaceInvite, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceInvite & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, WorkspaceInvite, import("mongoose").Document<unknown, {}, WorkspaceInvite, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceInvite & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    email?: import("mongoose").SchemaDefinitionProperty<string, WorkspaceInvite, import("mongoose").Document<unknown, {}, WorkspaceInvite, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceInvite & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    tokenHash?: import("mongoose").SchemaDefinitionProperty<string, WorkspaceInvite, import("mongoose").Document<unknown, {}, WorkspaceInvite, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceInvite & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    teamId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, WorkspaceInvite, import("mongoose").Document<unknown, {}, WorkspaceInvite, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceInvite & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    projectId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, WorkspaceInvite, import("mongoose").Document<unknown, {}, WorkspaceInvite, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceInvite & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    projectIds?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId[] | undefined, WorkspaceInvite, import("mongoose").Document<unknown, {}, WorkspaceInvite, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceInvite & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    access?: import("mongoose").SchemaDefinitionProperty<AccessRole | undefined, WorkspaceInvite, import("mongoose").Document<unknown, {}, WorkspaceInvite, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceInvite & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    expiresAt?: import("mongoose").SchemaDefinitionProperty<Date, WorkspaceInvite, import("mongoose").Document<unknown, {}, WorkspaceInvite, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceInvite & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    acceptedBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, WorkspaceInvite, import("mongoose").Document<unknown, {}, WorkspaceInvite, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkspaceInvite & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, WorkspaceInvite>;
