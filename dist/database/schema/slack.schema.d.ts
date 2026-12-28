import { Schema as MongoSchema, Types } from 'mongoose';
export declare class SlackInstallation {
    ownerId: Types.ObjectId;
    teamId: string;
    teamName: string;
    encryptedToken: string;
}
export declare const SlackInstallationSchema: MongoSchema<SlackInstallation, import("mongoose").Model<SlackInstallation, any, any, any, any, any, SlackInstallation & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SlackInstallation, import("mongoose").Document<unknown, {}, SlackInstallation, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SlackInstallation & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SlackInstallation, import("mongoose").Document<unknown, {}, SlackInstallation, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackInstallation & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    teamId?: import("mongoose").SchemaDefinitionProperty<string, SlackInstallation, import("mongoose").Document<unknown, {}, SlackInstallation, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackInstallation & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    teamName?: import("mongoose").SchemaDefinitionProperty<string, SlackInstallation, import("mongoose").Document<unknown, {}, SlackInstallation, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackInstallation & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    encryptedToken?: import("mongoose").SchemaDefinitionProperty<string, SlackInstallation, import("mongoose").Document<unknown, {}, SlackInstallation, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackInstallation & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SlackInstallation>;
export declare class SlackOAuthState {
    digest: string;
    ownerId: Types.ObjectId;
    projectId: Types.ObjectId;
    expiresAt: Date;
}
export declare const SlackOAuthStateSchema: MongoSchema<SlackOAuthState, import("mongoose").Model<SlackOAuthState, any, any, any, any, any, SlackOAuthState & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SlackOAuthState, import("mongoose").Document<unknown, {}, SlackOAuthState, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SlackOAuthState & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    digest?: import("mongoose").SchemaDefinitionProperty<string, SlackOAuthState, import("mongoose").Document<unknown, {}, SlackOAuthState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackOAuthState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SlackOAuthState, import("mongoose").Document<unknown, {}, SlackOAuthState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackOAuthState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    projectId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SlackOAuthState, import("mongoose").Document<unknown, {}, SlackOAuthState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackOAuthState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    expiresAt?: import("mongoose").SchemaDefinitionProperty<Date, SlackOAuthState, import("mongoose").Document<unknown, {}, SlackOAuthState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackOAuthState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SlackOAuthState>;
export declare class SlackProjectSettings {
    teamId: string;
    channelId: string;
    channelName: string;
    announceSprints: boolean;
    announceTasks: boolean;
    notifyAssignees: boolean;
    mentionAssignees?: boolean;
}
export declare const SlackProjectSettingsSchema: MongoSchema<SlackProjectSettings, import("mongoose").Model<SlackProjectSettings, any, any, any, any, any, SlackProjectSettings & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SlackProjectSettings, import("mongoose").Document<unknown, {}, SlackProjectSettings, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SlackProjectSettings & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    teamId?: import("mongoose").SchemaDefinitionProperty<string, SlackProjectSettings, import("mongoose").Document<unknown, {}, SlackProjectSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackProjectSettings & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    channelId?: import("mongoose").SchemaDefinitionProperty<string, SlackProjectSettings, import("mongoose").Document<unknown, {}, SlackProjectSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackProjectSettings & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    channelName?: import("mongoose").SchemaDefinitionProperty<string, SlackProjectSettings, import("mongoose").Document<unknown, {}, SlackProjectSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackProjectSettings & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    announceSprints?: import("mongoose").SchemaDefinitionProperty<boolean, SlackProjectSettings, import("mongoose").Document<unknown, {}, SlackProjectSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackProjectSettings & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    announceTasks?: import("mongoose").SchemaDefinitionProperty<boolean, SlackProjectSettings, import("mongoose").Document<unknown, {}, SlackProjectSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackProjectSettings & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    notifyAssignees?: import("mongoose").SchemaDefinitionProperty<boolean, SlackProjectSettings, import("mongoose").Document<unknown, {}, SlackProjectSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackProjectSettings & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    mentionAssignees?: import("mongoose").SchemaDefinitionProperty<boolean | undefined, SlackProjectSettings, import("mongoose").Document<unknown, {}, SlackProjectSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackProjectSettings & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SlackProjectSettings>;
export type SlackEventKind = 'sprint' | 'task' | 'assignment' | 'assignment_channel';
export declare class SlackNotification {
    key: string;
    ownerId: Types.ObjectId;
    projectId: Types.ObjectId;
    itemId: Types.ObjectId;
    assigneeId?: Types.ObjectId;
    kind: SlackEventKind;
    teamId: string;
    channelId: string;
    attempts: number;
    status: 'pending' | 'sent' | 'skipped' | 'failed';
    nextAttemptAt: Date;
    expiresAt?: Date;
}
export declare const SlackNotificationSchema: MongoSchema<SlackNotification, import("mongoose").Model<SlackNotification, any, any, any, any, any, SlackNotification & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    key?: import("mongoose").SchemaDefinitionProperty<string, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    projectId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    itemId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    assigneeId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    kind?: import("mongoose").SchemaDefinitionProperty<SlackEventKind, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    teamId?: import("mongoose").SchemaDefinitionProperty<string, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    channelId?: import("mongoose").SchemaDefinitionProperty<string, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    attempts?: import("mongoose").SchemaDefinitionProperty<number, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<"pending" | "sent" | "skipped" | "failed", SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    nextAttemptAt?: import("mongoose").SchemaDefinitionProperty<Date, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    expiresAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, SlackNotification, import("mongoose").Document<unknown, {}, SlackNotification, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SlackNotification & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SlackNotification>;
