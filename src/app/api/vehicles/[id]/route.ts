import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId, parseJsonBody } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { updateVehicleSchema } from '@/schemas/vehicle.schema';
import { vehicleService } from '@/services/vehicle.service';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const vehicle = await vehicleService.getById(id);
		return successResponse(vehicle);
	});
}

export async function PATCH(request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const body = await parseJsonBody(request, updateVehicleSchema.omit({ id: true }));
		const ctx = await getApiContext();
		const vehicle = await vehicleService.update({ ...body, id }, ctx);
		return successResponse(vehicle, 'Vehicle updated');
	});
}

export async function DELETE(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const ctx = await getApiContext();
		const result = await vehicleService.remove(id, ctx);
		return successResponse(result, 'Vehicle deleted');
	});
}
