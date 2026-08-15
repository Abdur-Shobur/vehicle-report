import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { sparePartService } from '@/services/spare-part.service';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const history = await sparePartService.listPriceHistory(id);
		return successResponse(history);
	});
}
