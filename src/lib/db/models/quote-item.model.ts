import { QUOTE_ITEM_TYPES } from '@/constants';
import { Schema } from '@/lib/db/schema-helpers';
import { registerModel } from '@/lib/db/register-model';
import type { QuoteItemDocument } from './documents';

const QuoteItemSchema = new Schema(
	{
		quoteId: { type: Schema.Types.ObjectId, ref: 'Quote', required: true },
		itemType: { type: String, enum: QUOTE_ITEM_TYPES, required: true },
		itemCode: { type: String, trim: true },
		description: { type: String, required: true, trim: true },
		quantity: { type: Number, required: true, min: 0 },
		unitPrice: { type: Number, required: true, min: 0 },
		totalPrice: { type: Number, required: true, min: 0 },
	},
	{ timestamps: false }
);

QuoteItemSchema.index({ quoteId: 1 });
QuoteItemSchema.index({ itemType: 1 });

export const QuoteItemModel = registerModel<QuoteItemDocument>(
	'QuoteItem',
	QuoteItemSchema,
	'quote_items'
);
