import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { parseJsonBody, parseSearchParams } from '@/lib/api/request';
import { paginatedResponse, successResponse } from '@/lib/api/response';
import {
	createSupplierSchema,
	searchSupplierSchema,
	updateSupplierSchema,
} from '@/schemas/supplier.schema';
import { supplierService } from '@/services/supplier.service';

export async function GET(request: Request) {
	return handleApiRoute(async () => {
		const query = parseSearchParams(request, searchSupplierSchema);
		const result = await supplierService.list(query);
		return paginatedResponse(result.data, result.meta);
	});
}

export async function POST(request: Request) {
	return handleApiRoute(async () => {
		const body = await parseJsonBody(request, createSupplierSchema);
		const ctx = await getApiContext();
		const supplier = await supplierService.create(body, ctx);
		return successResponse(supplier, 'Supplier created');
	});
}
