var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var HttpErrorFilter_1;
import { Catch, HttpException, Logger } from '@nestjs/common';
import { STATUS_CODES } from 'node:http';
import { PlanningDraftException } from '../../modules/planning/planning-draft.exception.js';
import { ImageUploadsUnavailableException } from './image-uploads-unavailable.exception.js';
import { ImageUploadProviderException } from './image-upload-provider.exception.js';
let HttpErrorFilter = HttpErrorFilter_1 = class HttpErrorFilter {
    logger = new Logger(HttpErrorFilter_1.name);
    catch(exception, host) {
        const response = host.switchToHttp().getResponse();
        if (response.headersSent) {
            response.end();
            return;
        }
        const requestId = response.getHeader('X-Request-Id');
        const status = exception instanceof HttpException ? exception.getStatus() : 500;
        const reason = STATUS_CODES[status] ?? 'Request failed';
        const payload = status < 500 &&
            status !== 404 &&
            exception instanceof HttpException &&
            !exception.cause
            ? exception.getResponse()
            : undefined;
        const message = exception instanceof ImageUploadsUnavailableException
            ? ImageUploadsUnavailableException.publicMessage
            : exception instanceof ImageUploadProviderException ||
                exception instanceof PlanningDraftException
                ? exception.publicMessage
                : typeof payload === 'string'
                    ? payload
                    : typeof payload === 'object' && 'message' in payload
                        ? payload.message
                        : undefined;
        if (status >= 500) {
            this.logger.error({ status, requestId });
        }
        response.status(status).json({
            statusCode: status,
            message: typeof message === 'string' ||
                (Array.isArray(message) &&
                    message.every((item) => typeof item === 'string'))
                ? message
                : reason,
            error: reason,
        });
    }
};
HttpErrorFilter = HttpErrorFilter_1 = __decorate([
    Catch()
], HttpErrorFilter);
export { HttpErrorFilter };
//# sourceMappingURL=http-error.filter.js.map