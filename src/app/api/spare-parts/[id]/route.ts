import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId, parseJsonBody } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { updateSparePartSchema } from '@/schemas/warehouse.schema';
import { sparePartService } from '@/services/spare-part.service';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const sparePart = await sparePartService.getById(id);
		return successResponse(sparePart);
	});
}

export async function PATCH(request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const body = await parseJsonBody(
			request,
			updateSparePartSchema.omit({ id: true })
		);
		const ctx = await getApiContext();
		const sparePart = await sparePartService.update({ ...body, id }, ctx);
		return successResponse(sparePart, 'Spare part updated');
	});
}

export async function DELETE(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const ctx = await getApiContext();
		const result = await sparePartService.remove(id, ctx);
		return successResponse(result, 'Spare part deleted');
	});
}
