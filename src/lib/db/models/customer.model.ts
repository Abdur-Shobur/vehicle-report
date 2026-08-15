import { auditFields, defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { CustomerDocument } from './documents';

const CustomerSchema = new Schema(
	{
		customerCode: { type: String, required: true, unique: true, trim: true },
		companyName: { type: String, required: true, trim: true },
		contactPerson: { type: String, trim: true },
		phone: { type: String, required: true, trim: true },
		email: { type: String, lowercase: true, trim: true },
		address: { type: String, trim: true },
		city: { type: String, trim: true },
		notes: { type: String },
		...auditFields,
	},
	defaultSchemaOptions
);

CustomerSchema.index({ customerCode: 1 });
CustomerSchema.index({
	companyName: 'text',
	contactPerson: 'text',
	phone: 'text',
});

export const CustomerModel = registerModel<CustomerDocument>(
	'Customer',
	CustomerSchema,
	'customers'
);
