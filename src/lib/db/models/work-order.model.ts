import { WORK_ORDER_STATUSES, WORK_TYPES } from '@/constants';
import { auditFields, defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { WorkOrderDocument } from './documents';

const WorkOrderSchema = new Schema(
	{
		workOrderNumber: {
			type: String,
			required: true,
			unique: true,
			trim: true,
		},
		customerId: {
			type: Schema.Types.ObjectId,
			ref: 'Customer',
			required: true,
		},
		vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
		quoteId: { type: Schema.Types.ObjectId, ref: 'Quote' },
		responsibleUserId: { type: Schema.Types.ObjectId, ref: 'User' },
		workType: { type: String, enum: WORK_TYPES, required: true },
		status: {
			type: String,
			enum: WORK_ORDER_STATUSES,
			default: 'OPEN',
		},
		openDate: { type: Date, required: true, default: Date.now },
		closeDate: { type: Date },
		notes: { type: String },
		...auditFields,
	},
	defaultSchemaOptions
);

WorkOrderSchema.index({ workOrderNumber: 1 });
WorkOrderSchema.index({ customerId: 1 });
WorkOrderSchema.index({ vehicleId: 1 });
WorkOrderSchema.index({ quoteId: 1 });
WorkOrderSchema.index({ responsibleUserId: 1 });
WorkOrderSchema.index({ status: 1 });
WorkOrderSchema.index({ openDate: -1 });

export const WorkOrderModel = registerModel<WorkOrderDocument>(
	'WorkOrder',
	WorkOrderSchema,
	'work_orders'
);
