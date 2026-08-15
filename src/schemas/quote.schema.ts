import { z } from 'zod';
import { deleteSchema, objectIdSchema, paginationSchema } from './common.schema';
import { quoteItemTypeSchema, quoteStatusSchema } from './enums.schema';
import {
	moneySchema,
	nonNegativeIntSchema,
	optionalString,
	requiredString,
} from './fields.schema';

export const quoteItemFields = {
	itemType: quoteItemTypeSchema,
	itemCode: optionalString,
	description: requiredString('Item description is required.'),
	quantity: nonNegativeIntSchema,
	unitPrice: moneySchema,
	totalPrice: moneySchema,
};

export const createQuoteItemSchema = z.object(quoteItemFields);

export const updateQuoteItemSchema = createQuoteItemSchema.partial().extend({
	id: objectIdSchema,
});

export const deleteQuoteItemSchema = deleteSchema;

const quoteFields = {
	quoteNumber: optionalString,
	revisionNumber: optionalString,
	customerId: objectIdSchema,
	vehicleId: objectIdSchema.optional(),
	status: quoteStatusSchema.optional(),
	subtotal: moneySchema.optional(),
	taxAmount: moneySchema.optional(),
	totalAmount: moneySchema.optional(),
	notes: optionalString,
	items: z.array(createQuoteItemSchema).optional(),
};

export const createQuoteSchema = z.object(quoteFields);

export const updateQuoteSchema = createQuoteSchema.partial().extend({
	id: objectIdSchema,
});

export const deleteQuoteSchema = deleteSchema;

export const searchQuoteSchema = paginationSchema.extend({
	customerId: objectIdSchema.optional(),
	vehicleId: objectIdSchema.optional(),
	status: quoteStatusSchema.optional(),
});

export const approveQuoteSchema = z.object({
	id: objectIdSchema,
});

export const rejectQuoteSchema = z.object({
	id: objectIdSchema,
	notes: optionalString,
});

export type CreateQuoteInput = z.infer<typeof createQuoteSchema>;
export type UpdateQuoteInput = z.infer<typeof updateQuoteSchema>;
export type SearchQuoteInput = z.infer<typeof searchQuoteSchema>;
export type CreateQuoteItemInput = z.infer<typeof createQuoteItemSchema>;
