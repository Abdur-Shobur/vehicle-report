import { QUOTE_STATUSES } from '@/constants';
import { auditFields, defaultSchemaOptions, Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { QuoteDocument } from './documents';

const QuoteSchema = new Schema(
	{
		quoteNumber: { type: String, required: true, trim: true },
		revisionNumber: { type: String, required: true, default: '1' },
		customerId: {
			type: Schema.Types.ObjectId,
			ref: 'Customer',
			required: true,
		},
		vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
		status: {
			type: String,
			enum: QUOTE_STATUSES,
			default: 'DRAFT',
		},
		subtotal: { type: Number, default: 0, min: 0 },
		taxAmount: { type: Number, default: 0, min: 0 },
		totalAmount: { type: Number, default: 0, min: 0 },
		notes: { type: String },
		...auditFields,
	},
	defaultSchemaOptions
);

QuoteSchema.index({ quoteNumber: 1, revisionNumber: 1 }, { unique: true });
QuoteSchema.index({ customerId: 1 });
QuoteSchema.index({ vehicleId: 1 });
QuoteSchema.index({ status: 1 });
QuoteSchema.index({ createdAt: -1 });

export const QuoteModel = registerModel<QuoteDocument>(
	'Quote',
	QuoteSchema,
	'quotes'
);
