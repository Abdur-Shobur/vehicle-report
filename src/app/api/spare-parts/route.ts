import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { parseJsonBody, parseSearchParams } from '@/lib/api/request';
import { paginatedResponse, successResponse } from '@/lib/api/response';
import {
	createSparePartSchema,
	searchSparePartSchema,
	updateSparePartSchema,
} from '@/schemas/warehouse.schema';
import { sparePartService } from '@/services/spare-part.service';

export async function GET(request: Request) {
	return handleApiRoute(async () => {
		const query = parseSearchParams(request, searchSparePartSchema);
		const result = await sparePartService.list(query);
		return paginatedResponse(result.data, result.meta);
	});
}

export async function POST(request: Request) {
	return handleApiRoute(async () => {
		const body = await parseJsonBody(request, createSparePartSchema);
		const ctx = await getApiContext();
		const sparePart = await sparePartService.create(body, ctx);
		return successResponse(sparePart, 'Spare part created');
	});
}
