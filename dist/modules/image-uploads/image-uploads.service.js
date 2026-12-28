var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var ImageUploadsService_1;
import { BadRequestException, ConflictException, Injectable, Logger, NotFoundException, } from '@nestjs/common';
import { ImageUploadsUnavailableException } from '../../common/http/image-uploads-unavailable.exception.js';
import { ImageUploadProviderException } from '../../common/http/image-upload-provider.exception.js';
export const IMAGE_UPLOAD_LIMIT = 5 * 1024 * 1024;
let ImageUploadsService = ImageUploadsService_1 = class ImageUploadsService {
    logger = new Logger(ImageUploadsService_1.name);
    async upload(file) {
        if (!file?.buffer.length || file.buffer.length > IMAGE_UPLOAD_LIMIT) {
            throw new BadRequestException('Choose an image of up to 5 MB.');
        }
        const bytes = file.buffer;
        const header = bytes.subarray(0, 12);
        const mime = header
            .subarray(0, 8)
            .equals(Buffer.from('89504e470d0a1a0a', 'hex'))
            ? 'image/png'
            : header.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex'))
                ? 'image/jpeg'
                : /^GIF8[79]a/.test(header.toString('ascii'))
                    ? 'image/gif'
                    : header.toString('ascii', 0, 4) === 'RIFF' &&
                        header.toString('ascii', 8, 12) === 'WEBP'
                        ? 'image/webp'
                        : null;
        if (!mime)
            throw new BadRequestException('Choose a PNG, JPEG, GIF, or WebP image.');
        const apiKey = process.env.IMGBB_API_KEY?.trim();
        if (!apiKey)
            throw new ImageUploadsUnavailableException();
        const form = new FormData();
        form.set('key', apiKey);
        form.set('image', new Blob([Uint8Array.from(bytes)], { type: mime }), `attachment.${mime.split('/')[1]}`);
        let url;
        let providerStatus;
        let providerCode;
        try {
            const response = await fetch('https://api.imgbb.com/1/upload', {
                method: 'POST',
                body: form,
                redirect: 'error',
                signal: AbortSignal.timeout(20_000),
            });
            providerStatus = response.status;
            if (response.ok) {
                const body = (await response.json());
                if (body?.success === true &&
                    typeof body.data?.url === 'string' &&
                    body.data.url.length <= 2048) {
                    const parsed = new URL(body.data.url);
                    if (parsed.origin === 'https://i.ibb.co' &&
                        !parsed.username &&
                        !parsed.password)
                        url = parsed.href;
                }
            }
            else {
                const body = (await response.json().catch(() => null));
                if (typeof body?.error?.code === 'number' &&
                    Number.isSafeInteger(body.error.code)) {
                    providerCode = body.error.code;
                }
            }
        }
        catch {
        }
        if (!url) {
            this.logger.warn({
                provider: 'ImgBB',
                status: providerStatus,
                code: providerCode,
            });
            throw new ImageUploadProviderException(providerCode === 103 ? 'forbidden' : 'rejected');
        }
        return {
            url,
            name: file.originalname.trim().slice(0, 160) || 'Image',
            createdAt: new Date(),
        };
    }
    async attach(file, target, append) {
        const limit = 20;
        if (!target)
            throw new NotFoundException('Image target not found.');
        if ((target.images?.length ?? 0) >= limit)
            throw new ConflictException('This item already has 20 images.');
        const image = await this.upload(file);
        const result = await append(image, limit);
        if (!result.matchedCount)
            throw new ConflictException('The image could not be attached. Refresh the item and try again.');
        return image;
    }
};
ImageUploadsService = ImageUploadsService_1 = __decorate([
    Injectable()
], ImageUploadsService);
export { ImageUploadsService };
//# sourceMappingURL=image-uploads.service.js.map