import { z } from 'zod';
import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId, parseJsonBody } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { optionalString } from '@/schemas/fields.schema';
import { sparePartService } from '@/services/spare-part.service';

type RouteContext = { params: Promise<{ id: string }> };

const stockBodySchema = z.object({
	quantity: z.coerce.number().int(),
	reason: optionalString,
});

export async function PATCH(request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const body = await parseJsonBody(request, stockBodySchema);
		const ctx = await getApiContext();
		const sparePart = await sparePartService.adjustStock(
			id,
			body.quantity,
			ctx
		);
		return successResponse(sparePart, 'Stock adjusted');
	});
}
