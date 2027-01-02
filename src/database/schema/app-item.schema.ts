import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Schema as MongoSchema, Types } from 'mongoose';

export const APP_KINDS = ['note', 'sheet', 'canvas', 'event'] as const;
export type AppKind = (typeof APP_KINDS)[number];

/** A personal note, spreadsheet, canvas or calendar event. Private to its owner. */
@Schema({ timestamps: true, versionKey: false, minimize: false })
export class AppItem {
  @Prop({ required: true, type: MongoSchema.Types.ObjectId, select: false })
  ownerId!: Types.ObjectId;

  @Prop({ required: true, enum: APP_KINDS, type: String })
  kind!: AppKind;

  @Prop({ required: true, maxlength: 100 }) title!: string;

  @Prop({ type: MongoSchema.Types.Mixed, required: true })
  data!: Record<string, unknown>;

  @Prop({ required: true, default: 0 }) revision!: number;
}

export const AppItemSchemaDefinition = SchemaFactory.createForClass(AppItem);
AppItemSchemaDefinition.index({ ownerId: 1, kind: 1, updatedAt: -1 });
