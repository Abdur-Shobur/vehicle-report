import { getApiContext } from '@/lib/api/auth-context';
import { handleApiRoute } from '@/lib/api/handler';
import { parseJsonBody, parseSearchParams } from '@/lib/api/request';
import { paginatedResponse, successResponse } from '@/lib/api/response';
import {
	createQuoteSchema,
	searchQuoteSchema,
	updateQuoteSchema,
} from '@/schemas/quote.schema';
import { quoteService } from '@/services/quote.service';

export async function GET(request: Request) {
	return handleApiRoute(async () => {
		const query = parseSearchParams(request, searchQuoteSchema);
		const result = await quoteService.list(query);
		return paginatedResponse(result.data, result.meta);
	});
}

export async function POST(request: Request) {
	return handleApiRoute(async () => {
		const body = await parseJsonBody(request, createQuoteSchema);
		const ctx = await getApiContext();
		const quote = await quoteService.create(body, ctx);
		return successResponse(quote, 'Quote created');
	});
}
