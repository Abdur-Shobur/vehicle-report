import {
	CustomerModel,
	LaborEntryModel,
	PhotoModel,
	QuoteModel,
	WorkOrderModel,
} from '@/lib/db';
import type { SearchDashboardInput } from '@/schemas/dashboard.schema';
import type { DashboardData } from '@/types';
import { getRecentActivities } from '@/services/activity-log.service';
import { serializeDocs } from '@/lib/api/serialize';
import { connectDB } from '@/lib/db';

class DashboardService {
	async getData(query: SearchDashboardInput = {}) {
		await connectDB();

		const dateFilter =
			query.from || query.to
				? {
						createdAt: {
							...(query.from ? { $gte: query.from } : {}),
							...(query.to ? { $lte: query.to } : {}),
						},
					}
				: {};

		const [
			openWorkOrders,
			pendingQuotes,
			revenueAgg,
			totalWorkedHours,
			activeCustomers,
			uploadedPhotos,
			recentActivities,
			recentPhotos,
		] = await Promise.all([
			WorkOrderModel.countDocuments({
				status: { $in: ['OPEN', 'IN_PROGRESS', 'AWAITING_MATERIAL'] },
			}),
			QuoteModel.countDocuments({ status: { $in: ['DRAFT', 'SENT'] } }),
			QuoteModel.aggregate([
				{ $match: { status: 'APPROVED', ...dateFilter } },
				{ $group: { _id: null, total: { $sum: '$totalAmount' } } },
			]),
			LaborEntryModel.aggregate([
				{ $group: { _id: null, total: { $sum: '$hours' } } },
			]),
			CustomerModel.countDocuments(),
			PhotoModel.countDocuments(),
			getRecentActivities(10),
			PhotoModel.find()
				.sort({ uploadedAt: -1 })
				.limit(6)
				.select('fileUrl category uploadedAt')
				.lean(),
		]);

		const data: DashboardData = {
			stats: {
				openWorkOrders,
				pendingQuotes,
				expectedRevenue: revenueAgg[0]?.total ?? 0,
				totalWorkedHours: totalWorkedHours[0]?.total ?? 0,
				activeCustomers,
				uploadedPhotos,
			},
			recentActivities: serializeDocs(
				recentActivities as Record<string, unknown>[]
			) as DashboardData['recentActivities'],
			recentPhotos: recentPhotos.map((photo) => ({
				_id: String(photo._id),
				fileUrl: photo.fileUrl,
				category: photo.category,
				uploadedAt: photo.uploadedAt,
			})),
		};

		return data;
	}
}

export const dashboardService = new DashboardService();
