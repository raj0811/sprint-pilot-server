import { BadGatewayException } from '@nestjs/common';
declare const messages: {
    readonly forbidden: "ImgBB blocked the upload (code 103). Check your ImgBB account or contact ImgBB support.";
    readonly rejected: "ImgBB could not save the image. Try again.";
};
export declare class ImageUploadProviderException extends BadGatewayException {
    readonly publicMessage: (typeof messages)[keyof typeof messages];
    constructor(reason?: keyof typeof messages);
}
export {};
