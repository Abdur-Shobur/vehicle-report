import { z } from 'zod';
import { deleteSchema, objectIdSchema, paginationSchema } from './common.schema';
import { insuranceStatusSchema } from './enums.schema';
import { optionalString, requiredString } from './fields.schema';

const insuranceClaimFields = {
	claimNumber: requiredString('Claim number is required.'),
	insuranceCompany: requiredString('Insurance company is required.'),
	adjusterName: optionalString,
	customerId: objectIdSchema,
	vehicleId: objectIdSchema.optional(),
	workOrderId: objectIdSchema.optional(),
	status: insuranceStatusSchema.optional(),
	notes: optionalString,
};

export const createInsuranceClaimSchema = z.object(insuranceClaimFields);

export const updateInsuranceClaimSchema =
	createInsuranceClaimSchema.partial().extend({ id: objectIdSchema });

export const deleteInsuranceClaimSchema = deleteSchema;

export const searchInsuranceClaimSchema = paginationSchema.extend({
	customerId: objectIdSchema.optional(),
	vehicleId: objectIdSchema.optional(),
	workOrderId: objectIdSchema.optional(),
	status: insuranceStatusSchema.optional(),
});

export const changeInsuranceStatusSchema = z.object({
	id: objectIdSchema,
	status: insuranceStatusSchema,
});

export type CreateInsuranceClaimInput = z.infer<typeof createInsuranceClaimSchema>;
export type UpdateInsuranceClaimInput = z.infer<typeof updateInsuranceClaimSchema>;
export type SearchInsuranceClaimInput = z.infer<typeof searchInsuranceClaimSchema>;
