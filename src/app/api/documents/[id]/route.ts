import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { getRouteId, parseJsonBody } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { createDocumentSchema } from '@/schemas/document.schema';
import { documentService } from '@/services/document.service';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const document = await documentService.getById(id);
		return successResponse(document);
	});
}

export async function PATCH(request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const body = await parseJsonBody(request, createDocumentSchema.partial());
		const ctx = await getApiContext();
		const document = await documentService.update(id, body, ctx);
		return successResponse(document, 'Document updated');
	});
}

export async function DELETE(_request: Request, context: RouteContext) {
	return handleApiRoute(async () => {
		const id = await getRouteId(context.params);
		const ctx = await getApiContext();
		const result = await documentService.remove(id, ctx);
		return successResponse(result, 'Document deleted');
	});
}
