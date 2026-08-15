import { handleApiRoute } from '@/lib/api/handler';
import { parseSearchParams } from '@/lib/api/request';
import { successResponse } from '@/lib/api/response';
import { searchDashboardSchema } from '@/schemas/dashboard.schema';
import { dashboardService } from '@/services/dashboard.service';

export async function GET(request: Request) {
	return handleApiRoute(async () => {
		const query = parseSearchParams(request, searchDashboardSchema);
		const data = await dashboardService.getData(query);
		return successResponse(data);
	});
}
