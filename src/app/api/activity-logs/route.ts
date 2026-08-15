import { handleApiRoute } from '@/lib/api/handler';
import { parseSearchParams } from '@/lib/api/request';
import { paginatedResponse } from '@/lib/api/response';
import { searchActivityLogSchema } from '@/schemas/dashboard.schema';
import { listActivityLogs } from '@/services/activity-log.service';

export async function GET(request: Request) {
	return handleApiRoute(async () => {
		const query = parseSearchParams(request, searchActivityLogSchema);
		const result = await listActivityLogs(query);
		return paginatedResponse(result.data, result.meta);
	});
}
