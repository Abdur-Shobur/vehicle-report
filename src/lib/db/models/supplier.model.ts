import { auditFields, defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { SupplierDocument } from './documents';

const SupplierSchema = new Schema(
	{
		companyName: { type: String, required: true, trim: true },
		contactPerson: { type: String, trim: true },
		phone: { type: String, trim: true },
		email: { type: String, lowercase: true, trim: true },
		address: { type: String, trim: true },
		notes: { type: String },
		...auditFields,
	},
	defaultSchemaOptions
);

SupplierSchema.index({ companyName: 'text', contactPerson: 'text' });

export const SupplierModel = registerModel<SupplierDocument>(
	'Supplier',
	SupplierSchema,
	'suppliers'
);
