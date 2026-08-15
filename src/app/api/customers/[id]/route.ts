import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId, parseJsonBody } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { updateCustomerSchema } from '@/schemas/customer.schema';
import { customerService } from '@/services/customer.service';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const customer = await customerService.getById(id);
		return successResponse(customer);
	});
}

export async function PATCH(request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const body = await parseJsonBody(request, updateCustomerSchema.omit({ id: true }));
		const ctx = await getApiContext();
		const customer = await customerService.update({ ...body, id }, ctx);
		return successResponse(customer, 'Customer updated');
	});
}

export async function DELETE(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const ctx = await getApiContext();
		const result = await customerService.remove(id, ctx);
		return successResponse(result, 'Customer deleted');
	});
}
