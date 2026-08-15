import { connectDB } from '@/lib/db';
import { ActivityLogModel } from '@/lib/db';
import { serializeDocs } from '@/lib/api/serialize';
import type { SearchActivityLogInput } from '@/schemas/dashboard.schema';
import type { ActivityLog } from '@/types';

type LogActivityInput = {
	module: string;
	action: string;
	userId: string;
	entityId: string;
	entityType: string;
	oldData?: Record<string, unknown>;
	newData?: Record<string, unknown>;
};

export async function logActivity(input: LogActivityInput): Promise<ActivityLog> {
	await connectDB();
	const entry = await ActivityLogModel.create({
		...input,
		createdAt: new Date(),
	});
	return entry.toObject() as unknown as ActivityLog;
}

export async function getRecentActivities(limit = 10) {
	await connectDB();
	return ActivityLogModel.find()
		.sort({ createdAt: -1 })
		.limit(limit)
		.lean()
		.exec();
}

export async function listActivityLogs(query: SearchActivityLogInput) {
	await connectDB();
	const filter: Record<string, unknown> = {};
	if (query.module) filter.module = query.module;
	if (query.action) filter.action = query.action;
	if (query.userId) filter.userId = query.userId;
	if (query.entityId) filter.entityId = query.entityId;
	if (query.entityType) filter.entityType = query.entityType;
	if (query.from || query.to) {
		filter.createdAt = {
			...(query.from ? { $gte: query.from } : {}),
			...(query.to ? { $lte: query.to } : {}),
		};
	}

	const page = query.page ?? 1;
	const limit = query.limit ?? 20;
	const skip = (page - 1) * limit;

	const [data, total] = await Promise.all([
		ActivityLogModel.find(filter)
			.sort({ createdAt: -1 })
			.skip(skip)
			.limit(limit)
			.lean()
			.exec(),
		ActivityLogModel.countDocuments(filter).exec(),
	]);

	return {
		data: serializeDocs(data as Record<string, unknown>[]),
		meta: {
			page,
			limit,
			total,
			totalPages: Math.ceil(total / limit) || 1,
		},
	};
}
