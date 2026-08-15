import { connectDB, isDBConnected } from '@/lib/db';
import { handleApiRoute } from '@/lib/api/handler';
import { successResponse } from '@/lib/api/response';

export async function GET() {
	return handleApiRoute(async () => {
		await connectDB();

		return successResponse({
			status: 'ok',
			database: isDBConnected() ? 'connected' : 'disconnected',
			timestamp: new Date().toISOString(),
		});
	});
}
