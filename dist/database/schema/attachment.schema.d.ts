export declare class ImageAttachment {
    url: string;
    name: string;
    createdAt: Date;
}
export declare const ImageAttachmentSchema: import("mongoose").Schema<ImageAttachment, import("mongoose").Model<ImageAttachment, any, any, any, any, any, ImageAttachment & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ImageAttachment, import("mongoose").Document<unknown, {}, ImageAttachment, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<ImageAttachment & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    url?: import("mongoose").SchemaDefinitionProperty<string, ImageAttachment, import("mongoose").Document<unknown, {}, ImageAttachment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ImageAttachment & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    name?: import("mongoose").SchemaDefinitionProperty<string, ImageAttachment, import("mongoose").Document<unknown, {}, ImageAttachment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ImageAttachment & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, ImageAttachment, import("mongoose").Document<unknown, {}, ImageAttachment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ImageAttachment & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, ImageAttachment>;
