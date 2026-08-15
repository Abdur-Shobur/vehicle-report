import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId, parseJsonBody } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { updateSupplierSchema } from '@/schemas/supplier.schema';
import { supplierService } from '@/services/supplier.service';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const supplier = await supplierService.getById(id);
		return successResponse(supplier);
	});
}

export async function PATCH(request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const body = await parseJsonBody(
			request,
			updateSupplierSchema.omit({ id: true })
		);
		const ctx = await getApiContext();
		const supplier = await supplierService.update({ ...body, id }, ctx);
		return successResponse(supplier, 'Supplier updated');
	});
}

export async function DELETE(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const ctx = await getApiContext();
		const result = await supplierService.remove(id, ctx);
		return successResponse(result, 'Supplier deleted');
	});
}
