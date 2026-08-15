import { z } from 'zod';
import { deleteSchema, objectIdSchema, paginationSchema } from './common.schema';
import { workOrderStatusSchema, workTypeSchema } from './enums.schema';
import {
	dateSchema,
	moneySchema,
	nonNegativeIntSchema,
	optionalString,
	requiredString,
} from './fields.schema';

const workOrderFields = {
	workOrderNumber: optionalString,
	customerId: objectIdSchema,
	vehicleId: objectIdSchema.optional(),
	quoteId: objectIdSchema.optional(),
	responsibleUserId: objectIdSchema.optional(),
	workType: workTypeSchema,
	status: workOrderStatusSchema.optional(),
	openDate: dateSchema.optional(),
	closeDate: dateSchema.optional(),
	notes: optionalString,
};

export const createWorkOrderSchema = z.object(workOrderFields);

export const updateWorkOrderSchema = createWorkOrderSchema.partial().extend({
	id: objectIdSchema,
});

export const deleteWorkOrderSchema = deleteSchema;

export const searchWorkOrderSchema = paginationSchema.extend({
	customerId: objectIdSchema.optional(),
	vehicleId: objectIdSchema.optional(),
	quoteId: objectIdSchema.optional(),
	responsibleUserId: objectIdSchema.optional(),
	status: workOrderStatusSchema.optional(),
	workType: workTypeSchema.optional(),
});

export const changeWorkOrderStatusSchema = z.object({
	id: objectIdSchema,
	status: workOrderStatusSchema,
});

export const createWorkOrderMaterialSchema = z.object({
	workOrderId: objectIdSchema,
	sparePartId: objectIdSchema,
	supplierId: objectIdSchema.optional(),
	quantity: nonNegativeIntSchema,
	purchasePrice: moneySchema,
	salePrice: moneySchema,
});

export const updateWorkOrderMaterialSchema =
	createWorkOrderMaterialSchema.partial().extend({
		id: objectIdSchema,
	});

export const deleteWorkOrderMaterialSchema = deleteSchema;

export const createLaborEntrySchema = z.object({
	workOrderId: objectIdSchema,
	employeeId: objectIdSchema,
	workDate: dateSchema,
	hours: moneySchema,
	activity: requiredString('Activity is required.'),
	notes: optionalString,
});

export const updateLaborEntrySchema = createLaborEntrySchema.partial().extend({
	id: objectIdSchema,
});

export const deleteLaborEntrySchema = deleteSchema;

export const searchLaborEntrySchema = paginationSchema.extend({
	workOrderId: objectIdSchema.optional(),
	employeeId: objectIdSchema.optional(),
});

export type CreateWorkOrderInput = z.infer<typeof createWorkOrderSchema>;
export type UpdateWorkOrderInput = z.infer<typeof updateWorkOrderSchema>;
export type SearchWorkOrderInput = z.infer<typeof searchWorkOrderSchema>;
export type CreateLaborEntryInput = z.infer<typeof createLaborEntrySchema>;
