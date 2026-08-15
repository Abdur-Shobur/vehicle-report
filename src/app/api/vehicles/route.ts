import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { parseJsonBody, parseSearchParams } from '@/lib/api/request';
import { paginatedResponse, successResponse } from '@/lib/api/response';
import {
	createVehicleSchema,
	searchVehicleSchema,
	updateVehicleSchema,
} from '@/schemas/vehicle.schema';
import { vehicleService } from '@/services/vehicle.service';

export async function GET(request: Request) {
	return handleApiRoute(async () => {
		const query = parseSearchParams(request, searchVehicleSchema);
		const result = await vehicleService.list(query);
		return paginatedResponse(result.data, result.meta);
	});
}

export async function POST(request: Request) {
	return handleApiRoute(async () => {
		const body = await parseJsonBody(request, createVehicleSchema);
		const ctx = await getApiContext();
		const vehicle = await vehicleService.create(body, ctx);
		return successResponse(vehicle, 'Vehicle created');
	});
}
