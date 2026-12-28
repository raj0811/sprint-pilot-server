import type { ImageAttachment } from '../../database/schema/attachment.schema.js';
export declare const IMAGE_UPLOAD_LIMIT: number;
export type UploadedImage = {
    buffer: Buffer;
    originalname: string;
};
export declare class ImageUploadsService {
    private readonly logger;
    upload(file: UploadedImage | undefined): Promise<ImageAttachment>;
    attach(file: UploadedImage | undefined, target: {
        images?: ImageAttachment[];
    } | null, append: (image: ImageAttachment, limit: number) => Promise<{
        matchedCount: number;
    }>): Promise<ImageAttachment>;
}
