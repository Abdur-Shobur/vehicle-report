import { auditFields, defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { LaborEntryDocument } from './documents';

const LaborEntrySchema = new Schema(
	{
		workOrderId: {
			type: Schema.Types.ObjectId,
			ref: 'WorkOrder',
			required: true,
		},
		employeeId: {
			type: Schema.Types.ObjectId,
			ref: 'User',
			required: true,
		},
		workDate: { type: Date, required: true },
		hours: { type: Number, required: true, min: 0 },
		activity: { type: String, required: true, trim: true },
		notes: { type: String },
		...auditFields,
	},
	defaultSchemaOptions
);

LaborEntrySchema.index({ workOrderId: 1 });
LaborEntrySchema.index({ employeeId: 1 });
LaborEntrySchema.index({ workDate: -1 });

export const LaborEntryModel = registerModel<LaborEntryDocument>(
	'LaborEntry',
	LaborEntrySchema,
	'labor_entries'
);
