'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
	MoreHorizontal,
	Pencil,
	Plus,
	Search,
	Trash2,
	Eye,
} from 'lucide-react';
import { formatDate } from '@/lib/format';
import type { Customer } from '@/types';
import { useAppDispatch, useEntityList } from '@/store/hooks';
import {
	clearCustomerError,
	deleteCustomer,
	fetchCustomers,
	setCustomerFilters,
} from '@/store/slices/customer.slice';
import { CustomerDeleteDialog } from '@/features/customers/customer-delete-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { TablePagination } from '@/components/shared/table-pagination';

export function CustomerTable() {
	const dispatch = useAppDispatch();
	const router = useRouter();
	const { items, loading, error, pagination, filters, clearError } =
		useEntityList((state) => state.customer, clearCustomerError);

	const [search, setSearch] = React.useState(filters.search);
	const [city, setCity] = React.useState(filters.city);
	const [deletingCustomer, setDeletingCustomer] =
		React.useState<Customer | null>(null);

	const loadCustomers = React.useCallback(
		(page: number, limit: number) => {
			void dispatch(
				fetchCustomers({
					page,
					limit,
					search: filters.search || undefined,
					city: filters.city || undefined,
				})
			);
		},
		[dispatch, filters.search, filters.city]
	);

	React.useEffect(() => {
		const timer = setTimeout(() => {
			dispatch(setCustomerFilters({ search, city }));
		}, 300);
		return () => clearTimeout(timer);
	}, [dispatch, search, city]);

	React.useEffect(() => {
		loadCustomers(1, pagination.limit);
	}, [filters.search, filters.city, pagination.limit, loadCustomers]);

	React.useEffect(() => {
		if (error) {
			toast.error(error);
			clearError();
		}
	}, [error, clearError]);

	const rangeStart =
		pagination.total === 0
			? 0
			: (pagination.page - 1) * pagination.limit + 1;
	const rangeEnd = Math.min(
		pagination.page * pagination.limit,
		pagination.total
	);

	const handleDelete = async (customer: Customer) => {
		const result = await dispatch(deleteCustomer(customer._id));
		if (deleteCustomer.fulfilled.match(result)) {
			toast.success('Customer deleted successfully.');
			setDeletingCustomer(null);
			loadCustomers();
		}
	};

	return (
		<div className="space-y-4">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<div className="flex flex-1 flex-col gap-2 sm:flex-row">
					<div className="relative flex-1 sm:max-w-sm">
						<Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							placeholder="Search customers..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="pl-9"
						/>
					</div>
					<Input
						placeholder="Filter by city"
						value={city}
						onChange={(e) => setCity(e.target.value)}
						className="sm:max-w-[180px]"
					/>
				</div>
				<Button asChild>
					<Link href="/customers/new">
						<Plus className="mr-2 size-4" />
						Add Customer
					</Link>
				</Button>
			</div>

			<div className="rounded-lg border">
				<Table>
					<TableHeader>
						<TableRow animated={false}>
							<TableHead>Code</TableHead>
							<TableHead>Company</TableHead>
							<TableHead>Contact</TableHead>
							<TableHead>Phone</TableHead>
							<TableHead>City</TableHead>
							<TableHead>Created</TableHead>
							<TableHead className="w-[70px] text-right">Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{loading && items.length === 0 ? (
							<TableRow>
								<TableCell colSpan={7} className="h-24 text-center">
									<Spinner className="mx-auto size-6" />
								</TableCell>
							</TableRow>
						) : items.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={7}
									className="h-24 text-center text-muted-foreground"
								>
									No customers found.
								</TableCell>
							</TableRow>
						) : (
							items.map((customer) => (
								<TableRow key={customer._id}>
									<TableCell className="font-mono text-sm">
										{customer.customerCode}
									</TableCell>
									<TableCell>
										<div className="font-medium">{customer.companyName}</div>
										{customer.email ? (
											<div className="text-xs text-muted-foreground">
												{customer.email}
											</div>
										) : null}
									</TableCell>
									<TableCell>{customer.contactPerson || '—'}</TableCell>
									<TableCell>{customer.phone}</TableCell>
									<TableCell>{customer.city || '—'}</TableCell>
									<TableCell className="text-muted-foreground">
										{formatDate(String(customer.createdAt))}
									</TableCell>
									<TableCell className="text-right">
										<DropdownMenu>
											<DropdownMenuTrigger asChild>
												<Button variant="ghost" size="icon" className="size-8">
													<MoreHorizontal className="size-4" />
													<span className="sr-only">Open menu</span>
												</Button>
											</DropdownMenuTrigger>
											<DropdownMenuContent align="end">
												<DropdownMenuItem
													onClick={() =>
														router.push(`/customers/${customer._id}`)
													}
												>
													<Eye className="mr-2 size-4" />
													View
												</DropdownMenuItem>
												<DropdownMenuItem
													onClick={() =>
														router.push(`/customers/${customer._id}/edit`)
													}
												>
													<Pencil className="mr-2 size-4" />
													Edit
												</DropdownMenuItem>
												<DropdownMenuSeparator />
												<DropdownMenuItem
													className="text-destructive focus:text-destructive"
													onClick={() => setDeletingCustomer(customer)}
												>
													<Trash2 className="mr-2 size-4" />
													Delete
												</DropdownMenuItem>
											</DropdownMenuContent>
										</DropdownMenu>
									</TableCell>
								</TableRow>
							))
						)}
					</TableBody>
				</Table>
				<TablePagination
					page={pagination.page}
					pageSize={pagination.limit}
					totalPages={pagination.totalPages}
					totalItems={pagination.total}
					rangeStart={rangeStart}
					rangeEnd={rangeEnd}
					onPageChange={(page) => loadCustomers(page, pagination.limit)}
					onPageSizeChange={(limit) => loadCustomers(1, limit)}
				/>
			</div>

			<CustomerDeleteDialog
				customer={deletingCustomer}
				open={Boolean(deletingCustomer)}
				onOpenChange={(open) => {
					if (!open) setDeletingCustomer(null);
				}}
				onConfirm={handleDelete}
			/>
		</div>
	);
}
