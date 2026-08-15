import { auditFields, defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { SparePartCategoryDocument } from './documents';

const SparePartCategorySchema = new Schema(
	{
		name: { type: String, required: true, unique: true, trim: true },
		description: { type: String },
		...auditFields,
	},
	defaultSchemaOptions
);

SparePartCategorySchema.index({ name: 1 });

export const SparePartCategoryModel = registerModel<SparePartCategoryDocument>(
	'SparePartCategory',
	SparePartCategorySchema,
	'spare_part_categories'
);
