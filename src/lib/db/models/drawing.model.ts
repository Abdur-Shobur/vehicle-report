import { defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { DrawingDocument } from './documents';

const DrawingSchema = new Schema(
	{
		customerId: { type: Schema.Types.ObjectId, ref: 'Customer' },
		workOrderId: { type: Schema.Types.ObjectId, ref: 'WorkOrder' },
		drawingCode: { type: String, required: true, trim: true },
		drawingName: { type: String, required: true, trim: true },
		drawingImage: { type: String },
		drawingFile: { type: String, required: true },
		drawingType: { type: String, trim: true },
	},
	defaultSchemaOptions
);

DrawingSchema.index({ workOrderId: 1 });
DrawingSchema.index({ customerId: 1 });
DrawingSchema.index({ drawingCode: 1 });

export const DrawingModel = registerModel<DrawingDocument>(
	'Drawing',
	DrawingSchema,
	'drawings'
);
