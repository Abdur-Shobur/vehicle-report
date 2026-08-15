import { Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { WorkOrderMaterialDocument } from './documents';

const WorkOrderMaterialSchema = new Schema(
	{
		workOrderId: {
			type: Schema.Types.ObjectId,
			ref: 'WorkOrder',
			required: true,
		},
		sparePartId: {
			type: Schema.Types.ObjectId,
			ref: 'SparePart',
			required: true,
		},
		supplierId: { type: Schema.Types.ObjectId, ref: 'Supplier' },
		quantity: { type: Number, required: true, min: 0 },
		purchasePrice: { type: Number, required: true, min: 0 },
		salePrice: { type: Number, required: true, min: 0 },
	},
	{ timestamps: true }
);

WorkOrderMaterialSchema.index({ workOrderId: 1 });
WorkOrderMaterialSchema.index({ sparePartId: 1 });

export const WorkOrderMaterialModel = registerModel<WorkOrderMaterialDocument>(
	'WorkOrderMaterial',
	WorkOrderMaterialSchema,
	'work_order_materials'
);
