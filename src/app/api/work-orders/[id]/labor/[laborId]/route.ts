import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { successResponse } from '@/lib/api/response';
import { workOrderService } from '@/services/work-order.service';

type RouteContext = { params: Promise<{ id: string; laborId: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const { id, laborId } = await context.params;
		const ctx = await getApiContext();
		const workOrder = await workOrderService.removeLaborEntry(id, laborId, ctx);
		return successResponse(workOrder, 'Labor entry removed');
	});
}
