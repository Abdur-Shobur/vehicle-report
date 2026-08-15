import { INSURANCE_STATUSES } from '@/constants';
import { auditFields, defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { InsuranceClaimDocument } from './documents';

const InsuranceClaimSchema = new Schema(
	{
		claimNumber: { type: String, required: true, unique: true, trim: true },
		insuranceCompany: { type: String, required: true, trim: true },
		adjusterName: { type: String, trim: true },
		customerId: {
			type: Schema.Types.ObjectId,
			ref: 'Customer',
			required: true,
		},
		vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
		workOrderId: { type: Schema.Types.ObjectId, ref: 'WorkOrder' },
		status: {
			type: String,
			enum: INSURANCE_STATUSES,
			default: 'OPEN',
		},
		notes: { type: String },
		...auditFields,
	},
	defaultSchemaOptions
);

InsuranceClaimSchema.index({ claimNumber: 1 });
InsuranceClaimSchema.index({ customerId: 1 });
InsuranceClaimSchema.index({ workOrderId: 1 });
InsuranceClaimSchema.index({ status: 1 });

export const InsuranceClaimModel = registerModel<InsuranceClaimDocument>(
	'InsuranceClaim',
	InsuranceClaimSchema,
	'insurance_claims'
);
