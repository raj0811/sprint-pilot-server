import type { ArgumentMetadata, PipeTransform } from '@nestjs/common';
export declare class JsonObjectBodyPipe implements PipeTransform<unknown, unknown> {
    transform(value: unknown, { type, data }: ArgumentMetadata): unknown;
}
