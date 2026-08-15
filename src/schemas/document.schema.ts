import { z } from 'zod';
import { deleteSchema, objectIdSchema, paginationSchema } from './common.schema';
import { documentTypeSchema, photoCategorySchema } from './enums.schema';
import { optionalString, requiredString, urlSchema } from './fields.schema';

export const createDocumentSchema = z.object({
	customerId: objectIdSchema.optional(),
	vehicleId: objectIdSchema.optional(),
	workOrderId: objectIdSchema.optional(),
	documentType: documentTypeSchema,
	documentName: requiredString('Document name is required.'),
	fileUrl: urlSchema,
});

export const updateDocumentSchema = createDocumentSchema.partial().extend({
	id: objectIdSchema,
});

export const deleteDocumentSchema = deleteSchema;

export const searchDocumentSchema = paginationSchema.extend({
	customerId: objectIdSchema.optional(),
	vehicleId: objectIdSchema.optional(),
	workOrderId: objectIdSchema.optional(),
	documentType: documentTypeSchema.optional(),
});

export const createPhotoSchema = z.object({
	customerId: objectIdSchema.optional(),
	vehicleId: objectIdSchema.optional(),
	workOrderId: objectIdSchema.optional(),
	category: photoCategorySchema,
	fileUrl: urlSchema,
});

export const updatePhotoSchema = createPhotoSchema.partial().extend({
	id: objectIdSchema,
});

export const deletePhotoSchema = deleteSchema;

export const searchPhotoSchema = paginationSchema.extend({
	customerId: objectIdSchema.optional(),
	vehicleId: objectIdSchema.optional(),
	workOrderId: objectIdSchema.optional(),
	category: photoCategorySchema.optional(),
});

export const createDrawingSchema = z.object({
	customerId: objectIdSchema.optional(),
	workOrderId: objectIdSchema.optional(),
	drawingCode: requiredString('Drawing code is required.'),
	drawingName: requiredString('Drawing name is required.'),
	drawingImage: optionalString,
	drawingFile: urlSchema,
	drawingType: optionalString,
});

export const updateDrawingSchema = createDrawingSchema.partial().extend({
	id: objectIdSchema,
});

export const deleteDrawingSchema = deleteSchema;

export const searchDrawingSchema = paginationSchema.extend({
	customerId: objectIdSchema.optional(),
	workOrderId: objectIdSchema.optional(),
});

export type CreateDocumentInput = z.infer<typeof createDocumentSchema>;
export type CreatePhotoInput = z.infer<typeof createPhotoSchema>;
export type CreateDrawingInput = z.infer<typeof createDrawingSchema>;
