import { z } from 'zod';

export const objectIdSchema = z
	.string()
	.regex(/^[a-f\d]{24}$/i, 'Invalid ID');

export const idParamSchema = z.object({
	id: objectIdSchema,
});

export const paginationSchema = z.object({
	page: z.coerce.number().int().min(1).default(1),
	limit: z.coerce.number().int().min(1).max(100).default(10),
	search: z.string().trim().optional(),
	sortBy: z.string().trim().optional(),
	sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export const dateRangeSchema = z.object({
	from: z.coerce.date().optional(),
	to: z.coerce.date().optional(),
});

export const deleteSchema = z.object({
	id: objectIdSchema,
});

export type PaginationInput = z.infer<typeof paginationSchema>;
export type DateRangeInput = z.infer<typeof dateRangeSchema>;

