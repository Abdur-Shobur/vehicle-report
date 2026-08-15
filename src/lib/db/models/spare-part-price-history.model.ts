import { Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { SparePartPriceHistoryDocument } from './documents';

const SparePartPriceHistorySchema = new Schema(
	{
		sparePartId: {
			type: Schema.Types.ObjectId,
			ref: 'SparePart',
			required: true,
		},
		supplierId: { type: Schema.Types.ObjectId, ref: 'Supplier' },
		oldPrice: { type: Number, required: true, min: 0 },
		newPrice: { type: Number, required: true, min: 0 },
		updatedAt: { type: Date, default: Date.now },
	},
	{ timestamps: false }
);

SparePartPriceHistorySchema.index({ sparePartId: 1, updatedAt: -1 });
SparePartPriceHistorySchema.index({ supplierId: 1 });

export const SparePartPriceHistoryModel =
	registerModel<SparePartPriceHistoryDocument>(
		'SparePartPriceHistory',
		SparePartPriceHistorySchema,
		'spare_part_price_history'
	);
