'use client';

import { PageHeader } from '@/components/shared/page-header';
import { CustomerTable } from '@/features/customers/customer-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEntityList } from '@/store/hooks';
import { clearCustomerError } from '@/store/slices/customer.slice';
import { Building2, Users } from 'lucide-react';

export function CustomersPageContent() {
	const { pagination, items } = useEntityList(
		(state) => state.customer,
		clearCustomerError
	);

	return (
		<div className="flex min-w-0 flex-col gap-6">
			<PageHeader
				title="Customers"
				description="Manage customer accounts, contacts, and service history."
			/>

			<div className="grid gap-4 sm:grid-cols-2">
				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
							<Users className="size-4" />
							Total Customers
						</CardTitle>
					</CardHeader>
					<CardContent className="text-2xl font-bold">
						{pagination.total}
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
							<Building2 className="size-4" />
							On This Page
						</CardTitle>
					</CardHeader>
					<CardContent className="text-2xl font-bold">{items.length}</CardContent>
				</Card>
			</div>

			<CustomerTable />
		</div>
	);
}
