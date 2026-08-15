import { auditFields, defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { VehicleDocument } from './documents';

const VehicleSchema = new Schema(
	{
		customerId: {
			type: Schema.Types.ObjectId,
			ref: 'Customer',
			required: true,
		},
		plateNumber: { type: String, required: true, trim: true },
		chassisNumber: { type: String, required: true, trim: true },
		brand: { type: String, trim: true },
		model: { type: String, trim: true },
		year: { type: Number, min: 1900, max: 2100 },
		color: { type: String, trim: true },
		notes: { type: String },
		...auditFields,
	},
	defaultSchemaOptions
);

VehicleSchema.index({ customerId: 1 });
VehicleSchema.index({ plateNumber: 1 });
VehicleSchema.index({ chassisNumber: 1 });

export const VehicleModel = registerModel<VehicleDocument>(
	'Vehicle',
	VehicleSchema,
	'vehicles'
);
