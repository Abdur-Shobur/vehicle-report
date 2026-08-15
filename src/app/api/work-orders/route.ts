import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { parseJsonBody, parseSearchParams } from '@/lib/api/request';
import { paginatedResponse, successResponse } from '@/lib/api/response';
import {
	createWorkOrderSchema,
	searchWorkOrderSchema,
	updateWorkOrderSchema,
} from '@/schemas/work-order.schema';
import { workOrderService } from '@/services/work-order.service';

export async function GET(request: Request) {
	return handleApiRoute(async () => {
		const query = parseSearchParams(request, searchWorkOrderSchema);
		const result = await workOrderService.list(query);
		return paginatedResponse(result.data, result.meta);
	});
}

export async function POST(request: Request) {
	return handleApiRoute(async () => {
		const body = await parseJsonBody(request, createWorkOrderSchema);
		const ctx = await getApiContext();
		const workOrder = await workOrderService.create(body, ctx);
		return successResponse(workOrder, 'Work order created');
	});
}
