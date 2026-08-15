import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { successResponse } from '@/lib/api/response';
import { workOrderService } from '@/services/work-order.service';

type RouteContext = { params: Promise<{ id: string; materialId: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const { id, materialId } = await context.params;
		const ctx = await getApiContext();
		const workOrder = await workOrderService.removeMaterial(
			id,
			materialId,
			ctx
		);
		return successResponse(workOrder, 'Material removed');
	});
}
