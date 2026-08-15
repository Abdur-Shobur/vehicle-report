import { z } from 'zod';
import { deleteSchema, objectIdSchema, paginationSchema } from './common.schema';
import { optionalEmail, optionalString, requiredString } from './fields.schema';

const supplierFields = {
	companyName: requiredString('Company name is required.'),
	contactPerson: optionalString,
	phone: optionalString,
	email: optionalEmail,
	address: optionalString,
	notes: optionalString,
};

export const createSupplierSchema = z.object(supplierFields);

export const updateSupplierSchema = createSupplierSchema.partial().extend({
	id: objectIdSchema,
});

export const deleteSupplierSchema = deleteSchema;

export const searchSupplierSchema = paginationSchema;

export type CreateSupplierInput = z.infer<typeof createSupplierSchema>;
export type UpdateSupplierInput = z.infer<typeof updateSupplierSchema>;
export type SearchSupplierInput = z.infer<typeof searchSupplierSchema>;
