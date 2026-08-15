import { z } from 'zod';
import { deleteSchema, objectIdSchema, paginationSchema } from './common.schema';
import {
	moneySchema,
	nonNegativeIntSchema,
	optionalString,
	requiredString,
} from './fields.schema';

export const createSparePartCategorySchema = z.object({
	name: requiredString('Category name is required.'),
	description: optionalString,
});

export const updateSparePartCategorySchema =
	createSparePartCategorySchema.partial().extend({
		id: objectIdSchema,
	});

export const deleteSparePartCategorySchema = deleteSchema;

const sparePartFields = {
	itemCode: requiredString('Item code is required.'),
	description: requiredString('Description is required.'),
	categoryId: objectIdSchema.optional(),
	supplierId: objectIdSchema.optional(),
	photo: optionalString,
	purchasePrice: moneySchema.optional(),
	salePrice: moneySchema.optional(),
	stockQty: nonNegativeIntSchema.optional(),
	minimumStock: nonNegativeIntSchema.optional(),
};

export const createSparePartSchema = z.object(sparePartFields);

export const updateSparePartSchema = createSparePartSchema.partial().extend({
	id: objectIdSchema,
});

export const deleteSparePartSchema = deleteSchema;

export const searchSparePartSchema = paginationSchema.extend({
	categoryId: objectIdSchema.optional(),
	supplierId: objectIdSchema.optional(),
	lowStock: z.coerce.boolean().optional(),
});

export const adjustStockSchema = z.object({
	id: objectIdSchema,
	quantity: z.coerce.number().int(),
	reason: optionalString,
});

export const createSparePartPriceHistorySchema = z.object({
	sparePartId: objectIdSchema,
	supplierId: objectIdSchema.optional(),
	oldPrice: moneySchema,
	newPrice: moneySchema,
});

export const searchSparePartPriceHistorySchema = paginationSchema.extend({
	sparePartId: objectIdSchema.optional(),
	supplierId: objectIdSchema.optional(),
});

export type CreateSparePartInput = z.infer<typeof createSparePartSchema>;
export type UpdateSparePartInput = z.infer<typeof updateSparePartSchema>;
export type SearchSparePartInput = z.infer<typeof searchSparePartSchema>;
