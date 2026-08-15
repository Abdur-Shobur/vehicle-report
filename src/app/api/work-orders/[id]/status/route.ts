import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId, parseJsonBody } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { changeWorkOrderStatusSchema } from '@/schemas/work-order.schema';
import { workOrderService } from '@/services/work-order.service';

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const body = await parseJsonBody(
			request,
			changeWorkOrderStatusSchema.omit({ id: true })
		);
		const ctx = await getApiContext();
		const workOrder = await workOrderService.changeStatus(id, body.status, ctx);
		return successResponse(workOrder, 'Work order status updated');
	});
}
