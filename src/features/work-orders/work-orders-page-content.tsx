'use client';

import { PageHeader } from '@/components/shared/page-header';
import { WorkOrderTable } from '@/features/work-orders/work-order-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEntityList } from '@/store/hooks';
import { clearWorkOrderError } from '@/store/slices/work-order.slice';
import { ClipboardList, Wrench } from 'lucide-react';
import type { WorkOrderStatus } from '@/types';

export function WorkOrdersPageContent() {
	const { pagination, items } = useEntityList(
		(state) => state.workOrder,
		clearWorkOrderError
	);

	const activeCount = items.filter((wo) =>
		(['OPEN', 'IN_PROGRESS', 'AWAITING_MATERIAL'] as WorkOrderStatus[]).includes(
			wo.status
		)
	).length;

	return (
		<div className="flex min-w-0 flex-col gap-6">
			<PageHeader
				title="Work Orders"
				description="Track repairs, outfitting, and shop floor work from open to close."
			/>

			<div className="grid gap-4 sm:grid-cols-2">
				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
							<ClipboardList className="size-4" />
							Total Work Orders
						</CardTitle>
					</CardHeader>
					<CardContent className="text-2xl font-bold">
						{pagination.total}
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
							<Wrench className="size-4" />
							Active on Page
						</CardTitle>
					</CardHeader>
					<CardContent className="text-2xl font-bold">{activeCount}</CardContent>
				</Card>
			</div>

			<WorkOrderTable />
		</div>
	);
}
