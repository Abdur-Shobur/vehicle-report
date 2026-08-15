import { z } from 'zod';
import { deleteSchema, objectIdSchema, paginationSchema } from './common.schema';
import {
	optionalString,
	requiredString,
	yearSchema,
} from './fields.schema';

const vehicleFields = {
	customerId: objectIdSchema,
	plateNumber: requiredString('License plate is required.'),
	chassisNumber: requiredString('Chassis number is required.'),
	brand: optionalString,
	model: optionalString,
	year: yearSchema,
	color: optionalString,
	notes: optionalString,
};

export const createVehicleSchema = z.object(vehicleFields);

export const updateVehicleSchema = createVehicleSchema.partial().extend({
	id: objectIdSchema,
});

export const deleteVehicleSchema = deleteSchema;

export const searchVehicleSchema = paginationSchema.extend({
	customerId: objectIdSchema.optional(),
	brand: z.string().trim().optional(),
});

export type CreateVehicleInput = z.infer<typeof createVehicleSchema>;
export type UpdateVehicleInput = z.infer<typeof updateVehicleSchema>;
export type SearchVehicleInput = z.infer<typeof searchVehicleSchema>;
