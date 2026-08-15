import type { ActivityLog } from './user.types';

export type DashboardStats = {
	openWorkOrders: number;
	pendingQuotes: number;
	expectedRevenue: number;
	totalWorkedHours: number;
	activeCustomers: number;
	uploadedPhotos: number;
};

export type DashboardData = {
	stats: DashboardStats;
	recentActivities: ActivityLog[];
	recentPhotos: {
		_id: string;
		fileUrl: string;
		category: string;
		uploadedAt: Date;
	}[];
};
