import { BadGatewayException } from '@nestjs/common';
const messages = {
    forbidden: 'ImgBB blocked the upload (code 103). Check your ImgBB account or contact ImgBB support.',
    rejected: 'ImgBB could not save the image. Try again.',
};
export class ImageUploadProviderException extends BadGatewayException {
    publicMessage;
    constructor(reason = 'rejected') {
        super(messages[reason]);
        this.publicMessage = messages[reason];
    }
}
//# sourceMappingURL=image-upload-provider.exception.js.map