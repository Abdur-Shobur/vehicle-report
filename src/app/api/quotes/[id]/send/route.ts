import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { quoteService } from '@/services/quote.service';

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const ctx = await getApiContext();
		const quote = await quoteService.markSent(id, ctx);
		return successResponse(quote, 'Quote marked as sent');
	});
}
