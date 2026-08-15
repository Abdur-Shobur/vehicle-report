'use client';

import * as React from 'react';
import { formatDate, formatRelativeTime } from '@/lib/format';
import { activityActionLabels } from '@/features/customers/customer-utils';
import type { ActivityLog } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from '@/components/ui/empty';
import { History } from 'lucide-react';
import { apiClient } from '@/utils/api-client';

interface CustomerTimelineProps {
	customerId: string;
}

export function CustomerTimeline({ customerId }: CustomerTimelineProps) {
	const [activities, setActivities] = React.useState<ActivityLog[]>([]);
	const [loading, setLoading] = React.useState(true);

	React.useEffect(() => {
		let cancelled = false;

		async function load() {
			setLoading(true);
			const response = await apiClient<{
				data: ActivityLog[];
				meta: unknown;
			}>(
				`/api/activity-logs?entityId=${customerId}&entityType=Customer&limit=20`
			);

			if (!cancelled && response.success) {
				setActivities(response.data.data);
			}
			if (!cancelled) setLoading(false);
		}

		void load();
		return () => {
			cancelled = true;
		};
	}, [customerId]);

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-2 text-base">
					<History className="size-4" />
					Activity Timeline
				</CardTitle>
			</CardHeader>
			<CardContent>
				{loading ? (
					<div className="flex justify-center py-8">
						<Spinner className="size-6" />
					</div>
				) : activities.length === 0 ? (
					<Empty className="border-0 py-6">
						<EmptyHeader>
							<EmptyMedia variant="icon">
								<History />
							</EmptyMedia>
							<EmptyTitle>No activity yet</EmptyTitle>
							<EmptyDescription>
								Changes to this customer will appear here.
							</EmptyDescription>
						</EmptyHeader>
					</Empty>
				) : (
					<div className="space-y-4">
						{activities.map((activity) => (
							<div
								key={activity._id}
								className="flex gap-3 border-l-2 border-muted pl-4"
							>
								<div className="min-w-0 flex-1">
									<div className="flex flex-wrap items-center gap-2">
										<Badge variant="secondary">
											{activityActionLabels[activity.action] ??
												activity.action}
										</Badge>
										<span className="text-xs text-muted-foreground">
											{formatRelativeTime(
												String(activity.createdAt)
											)}{' '}
											· {formatDate(String(activity.createdAt))}
										</span>
									</div>
									<p className="mt-1 text-sm text-muted-foreground">
										{activity.module} record updated
									</p>
								</div>
							</div>
						))}
					</div>
				)}
			</CardContent>
		</Card>
	);
}
