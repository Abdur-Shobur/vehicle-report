'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
	Building2,
	Mail,
	MapPin,
	Pencil,
	Phone,
	User,
} from 'lucide-react';
import { formatDate } from '@/lib/format';
import { PageHeader } from '@/components/shared/page-header';
import { CustomerTimeline } from '@/features/customers/customer-timeline';
import { CustomerDeleteDialog } from '@/features/customers/customer-delete-dialog';
import { useAppDispatch, useEntityDetail } from '@/store/hooks';
import {
	clearCustomerDetailError,
	deleteCustomer,
	fetchCustomerById,
} from '@/store/slices/customer.slice';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from '@/components/ui/empty';

interface CustomerDetailContentProps {
	customerId: string;
}

export function CustomerDetailContent({
	customerId,
}: CustomerDetailContentProps) {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const { selected: customer, loading, error, clearError } = useEntityDetail(
		(state) => state.customer,
		clearCustomerDetailError
	);
	const [deleteOpen, setDeleteOpen] = React.useState(false);

	React.useEffect(() => {
		void dispatch(fetchCustomerById(customerId));
	}, [dispatch, customerId]);

	React.useEffect(() => {
		if (error) {
			toast.error(error);
			clearError();
		}
	}, [error, clearError]);

	const handleDelete = async () => {
		if (!customer) return;
		const result = await dispatch(deleteCustomer(customer._id));
		if (deleteCustomer.fulfilled.match(result)) {
			toast.success('Customer deleted successfully.');
			router.push('/customers');
		}
	};

	if (loading && !customer) {
		return (
			<div className="flex justify-center py-20">
				<Spinner className="size-8" />
			</div>
		);
	}

	if (!customer) {
		return (
			<Empty className="py-16">
				<EmptyHeader>
					<EmptyMedia variant="icon">
						<Building2 />
					</EmptyMedia>
					<EmptyTitle>Customer not found</EmptyTitle>
					<EmptyDescription>
						This customer may have been deleted or the link is invalid.
					</EmptyDescription>
				</EmptyHeader>
				<Button asChild className="mt-4">
					<Link href="/customers">Back to customers</Link>
				</Button>
			</Empty>
		);
	}

	const infoItems = [
		{
			icon: User,
			label: 'Contact Person',
			value: customer.contactPerson || '—',
		},
		{ icon: Phone, label: 'Phone', value: customer.phone },
		{ icon: Mail, label: 'Email', value: customer.email || '—' },
		{ icon: MapPin, label: 'City', value: customer.city || '—' },
	];

	return (
		<div className="flex min-w-0 flex-col gap-6">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<PageHeader
					title={customer.companyName}
					description={`Customer code: ${customer.customerCode}`}
				/>
				<div className="flex gap-2">
					<Button variant="outline" asChild>
						<Link href={`/customers/${customerId}/edit`}>
							<Pencil className="mr-2 size-4" />
							Edit
						</Link>
					</Button>
					<Button variant="destructive" onClick={() => setDeleteOpen(true)}>
						Delete
					</Button>
				</div>
			</div>

			<div className="grid gap-6 lg:grid-cols-3">
				<div className="space-y-6 lg:col-span-2">
					<Card>
						<CardHeader>
							<CardTitle className="text-base">Contact Information</CardTitle>
						</CardHeader>
						<CardContent className="grid gap-4 sm:grid-cols-2">
							{infoItems.map((item) => (
								<div key={item.label} className="flex gap-3">
									<item.icon className="mt-0.5 size-4 text-muted-foreground" />
									<div>
										<p className="text-sm text-muted-foreground">
											{item.label}
										</p>
										<p className="font-medium">{item.value}</p>
									</div>
								</div>
							))}
							<div className="flex gap-3 sm:col-span-2">
								<MapPin className="mt-0.5 size-4 text-muted-foreground" />
								<div>
									<p className="text-sm text-muted-foreground">Address</p>
									<p className="font-medium">{customer.address || '—'}</p>
								</div>
							</div>
						</CardContent>
					</Card>

					{customer.notes ? (
						<Card>
							<CardHeader>
								<CardTitle className="text-base">Notes</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="whitespace-pre-wrap text-sm text-muted-foreground">
									{customer.notes}
								</p>
							</CardContent>
						</Card>
					) : null}

					<CustomerTimeline customerId={customerId} />
				</div>

				<div className="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle className="text-base">Record Info</CardTitle>
						</CardHeader>
						<CardContent className="space-y-3 text-sm">
							<div className="flex justify-between gap-4">
								<span className="text-muted-foreground">Created</span>
								<span>{formatDate(String(customer.createdAt))}</span>
							</div>
							<div className="flex justify-between gap-4">
								<span className="text-muted-foreground">Last updated</span>
								<span>{formatDate(String(customer.updatedAt))}</span>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>

			<CustomerDeleteDialog
				customer={customer}
				open={deleteOpen}
				onOpenChange={setDeleteOpen}
				onConfirm={handleDelete}
			/>
		</div>
	);
}
