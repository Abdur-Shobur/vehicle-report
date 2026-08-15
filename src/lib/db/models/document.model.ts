import { DOCUMENT_TYPES } from '@/constants';
import { Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { DocumentRecord } from './documents';

const DocumentSchema = new Schema(
	{
		customerId: { type: Schema.Types.ObjectId, ref: 'Customer' },
		vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
		workOrderId: { type: Schema.Types.ObjectId, ref: 'WorkOrder' },
		documentType: { type: String, enum: DOCUMENT_TYPES, required: true },
		documentName: { type: String, required: true, trim: true },
		fileUrl: { type: String, required: true },
		uploadedAt: { type: Date, default: Date.now },
	},
	{ timestamps: false }
);

DocumentSchema.index({ customerId: 1 });
DocumentSchema.index({ vehicleId: 1 });
DocumentSchema.index({ workOrderId: 1 });
DocumentSchema.index({ documentType: 1 });

export const DocumentModel = registerModel<DocumentRecord>(
	'Document',
	DocumentSchema,
	'documents'
);
