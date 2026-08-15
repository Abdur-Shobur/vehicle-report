import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId, parseJsonBody } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { updateWorkOrderSchema } from '@/schemas/work-order.schema';
import { workOrderService } from '@/services/work-order.service';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const workOrder = await workOrderService.getById(id);
		return successResponse(workOrder);
	});
}

export async function PATCH(request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const body = await parseJsonBody(
			request,
			updateWorkOrderSchema.omit({ id: true })
		);
		const ctx = await getApiContext();
		const workOrder = await workOrderService.update({ ...body, id }, ctx);
		return successResponse(workOrder, 'Work order updated');
	});
}

export async function DELETE(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const ctx = await getApiContext();
		const result = await workOrderService.remove(id, ctx);
		return successResponse(result, 'Work order deleted');
	});
}
