import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { parseJsonBody, parseSearchParams } from '@/lib/api/request';
import { paginatedResponse, successResponse } from '@/lib/api/response';
import {
	createDocumentSchema,
	searchDocumentSchema,
} from '@/schemas/document.schema';
import { documentService } from '@/services/document.service';

export async function GET(request: Request) {
	return handleApiRoute(async () => {
		const query = parseSearchParams(request, searchDocumentSchema);
		const result = await documentService.list(query);
		return paginatedResponse(result.data, result.meta);
	});
}

export async function POST(request: Request) {
	return handleApiRoute(async () => {
		const body = await parseJsonBody(request, createDocumentSchema);
		const ctx = await getApiContext();
		const document = await documentService.create(body, ctx);
		return successResponse(document, 'Document created');
	});
}
