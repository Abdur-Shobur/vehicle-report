import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId, parseJsonBody } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { createLaborEntrySchema } from '@/schemas/work-order.schema';
import { workOrderService } from '@/services/work-order.service';

type RouteContext = { params: Promise<{ id: string }> };

const laborBodySchema = createLaborEntrySchema.omit({ workOrderId: true });

export async function POST(request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const workOrderId = await getRouteId(context.params);
		const body = await parseJsonBody(request, laborBodySchema);
		const ctx = await getApiContext();
		const workOrder = await workOrderService.addLaborEntry(
			workOrderId,
			body,
			ctx
		);
		return successResponse(workOrder, 'Labor entry added');
	});
}
