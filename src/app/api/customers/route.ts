import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { parseJsonBody, parseSearchParams } from '@/lib/api/request';
import { paginatedResponse, successResponse } from '@/lib/api/response';
import {
	createCustomerSchema,
	searchCustomerSchema,
	updateCustomerSchema,
} from '@/schemas/customer.schema';
import { customerService } from '@/services/customer.service';

export async function GET(request: Request) {
	return handleApiRoute(async () => {
		const query = parseSearchParams(request, searchCustomerSchema);
		const result = await customerService.list(query);
		return paginatedResponse(result.data, result.meta);
	});
}

export async function POST(request: Request) {
	return handleApiRoute(async () => {
		const body = await parseJsonBody(request, createCustomerSchema);
		const ctx = await getApiContext();
		const customer = await customerService.create(body, ctx);
		return successResponse(customer, 'Customer created');
	});
}
