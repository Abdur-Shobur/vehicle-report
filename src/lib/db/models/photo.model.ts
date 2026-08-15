import { PHOTO_CATEGORIES } from '@/constants';
import { Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { PhotoDocument } from './documents';

const PhotoSchema = new Schema(
	{
		customerId: { type: Schema.Types.ObjectId, ref: 'Customer' },
		vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
		workOrderId: { type: Schema.Types.ObjectId, ref: 'WorkOrder' },
		category: { type: String, enum: PHOTO_CATEGORIES, required: true },
		fileUrl: { type: String, required: true },
		uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
		uploadedAt: { type: Date, default: Date.now },
	},
	{ timestamps: false }
);

PhotoSchema.index({ workOrderId: 1 });
PhotoSchema.index({ customerId: 1 });
PhotoSchema.index({ vehicleId: 1 });
PhotoSchema.index({ category: 1 });
PhotoSchema.index({ uploadedAt: -1 });

export const PhotoModel = registerModel<PhotoDocument>(
	'Photo',
	PhotoSchema,
	'photos'
);
