import { handleApiRoute } from '@/lib/api/handler';
import { successResponse } from '@/lib/api/response';
import { sparePartService } from '@/services/spare-part.service';

export async function GET() {
	return handleApiRoute(async () => {
		const categories = await sparePartService.listCategories();
		return successResponse(categories);
	});
}
