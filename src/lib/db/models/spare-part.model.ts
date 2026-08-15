import { auditFields, defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { SparePartDocument } from './documents';

const SparePartSchema = new Schema(
	{
		itemCode: { type: String, required: true, unique: true, trim: true },
		description: { type: String, required: true, trim: true },
		categoryId: { type: Schema.Types.ObjectId, ref: 'SparePartCategory' },
		supplierId: { type: Schema.Types.ObjectId, ref: 'Supplier' },
		photo: { type: String },
		purchasePrice: { type: Number, default: 0, min: 0 },
		salePrice: { type: Number, default: 0, min: 0 },
		stockQty: { type: Number, default: 0, min: 0 },
		minimumStock: { type: Number, default: 0, min: 0 },
		...auditFields,
	},
	defaultSchemaOptions
);

SparePartSchema.index({ itemCode: 1 });
SparePartSchema.index({ categoryId: 1 });
SparePartSchema.index({ supplierId: 1 });
SparePartSchema.index({ description: 'text', itemCode: 'text' });
SparePartSchema.index({ stockQty: 1 });

export const SparePartModel = registerModel<SparePartDocument>(
	'SparePart',
	SparePartSchema,
	'spare_parts'
);
