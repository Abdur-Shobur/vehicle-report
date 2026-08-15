'use client';

import { PageHeader } from '@/components/shared/page-header';
import { SparePartTable } from '@/features/warehouse/spare-part-table';
import { isLowStock } from '@/features/warehouse/warehouse-utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEntityList } from '@/store/hooks';
import { clearWarehouseError } from '@/store/slices/warehouse.slice';
import { AlertTriangle, Package } from 'lucide-react';

export function WarehousePageContent() {
	const { pagination, items } = useEntityList(
		(state) => state.warehouse,
		clearWarehouseError
	);

	const lowStockCount = items.filter((part) => isLowStock(part)).length;

	return (
		<div className="flex min-w-0 flex-col gap-6">
			<PageHeader
				title="Warehouse"
				description="Manage spare parts inventory, stock levels, and pricing."
			/>

			<div className="grid gap-4 sm:grid-cols-2">
				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
							<Package className="size-4" />
							Total Parts
						</CardTitle>
					</CardHeader>
					<CardContent className="text-2xl font-bold">
						{pagination.total}
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
							<AlertTriangle className="size-4" />
							Low Stock on Page
						</CardTitle>
					</CardHeader>
					<CardContent className="text-2xl font-bold">{lowStockCount}</CardContent>
				</Card>
			</div>

			<SparePartTable />
		</div>
	);
}
