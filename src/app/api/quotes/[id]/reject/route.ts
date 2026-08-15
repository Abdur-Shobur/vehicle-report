import { z } from 'zod';
import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId, parseJsonBody } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { optionalString } from '@/schemas/fields.schema';
import { quoteService } from '@/services/quote.service';

type RouteContext = { params: Promise<{ id: string }> };

const rejectBodySchema = z.object({
	notes: optionalString,
});

export async function POST(request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const body = await parseJsonBody(request, rejectBodySchema);
		const ctx = await getApiContext();
		const quote = await quoteService.reject(id, body.notes, ctx);
		return successResponse(quote, 'Quote rejected');
	});
}
