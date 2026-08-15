import { z } from 'zod';
import { deleteSchema, objectIdSchema, paginationSchema } from './common.schema';
import { optionalEmail, optionalString, requiredString } from './fields.schema';

const customerFields = {
	customerCode: requiredString('Customer code is required.'),
	companyName: requiredString('Company name is required.'),
	contactPerson: optionalString,
	phone: requiredString('Phone is required.'),
	email: optionalEmail,
	address: optionalString,
	city: optionalString,
	notes: optionalString,
};

export const createCustomerSchema = z.object(customerFields);

export const updateCustomerSchema = createCustomerSchema.partial().extend({
	id: objectIdSchema,
});

export const deleteCustomerSchema = deleteSchema;

export const searchCustomerSchema = paginationSchema.extend({
	city: z.string().trim().optional(),
});

export type CreateCustomerInput = z.infer<typeof createCustomerSchema>;
export type UpdateCustomerInput = z.infer<typeof updateCustomerSchema>;
export type SearchCustomerInput = z.infer<typeof searchCustomerSchema>;
