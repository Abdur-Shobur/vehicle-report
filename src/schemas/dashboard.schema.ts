import { z } from 'zod';
import { dateRangeSchema, objectIdSchema, paginationSchema } from './common.schema';

export const searchActivityLogSchema = paginationSchema
	.extend({
		module: z.string().trim().optional(),
		action: z.string().trim().optional(),
		userId: objectIdSchema.optional(),
		entityId: objectIdSchema.optional(),
		entityType: z.string().trim().optional(),
	})
	.merge(dateRangeSchema);

export const searchDashboardSchema = dateRangeSchema;

export type SearchActivityLogInput = z.infer<typeof searchActivityLogSchema>;
export type SearchDashboardInput = z.infer<typeof searchDashboardSchema>;
