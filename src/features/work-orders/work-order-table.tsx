'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
	Eye,
	MoreHorizontal,
	Pencil,
	Plus,
	Search,
	Trash2,
} from 'lucide-react';
import { formatDate } from '@/lib/format';
import type { WorkOrder, WorkOrderStatus, WorkType } from '@/types';
import { useAppDispatch, useEntityList } from '@/store/hooks';
import {
	clearWorkOrderError,
	deleteWorkOrder,
	fetchWorkOrders,
	setWorkOrderFilters,
} from '@/store/slices/work-order.slice';
import { WorkOrderDeleteDialog } from '@/features/work-orders/work-order-delete-dialog';
import { WorkOrderStatusBadge } from '@/features/work-orders/work-order-status-badge';
import {
	workOrderStatusOptions,
	workTypeLabels,
	workTypeOptions,
} from '@/features/work-orders/work-order-utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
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

export function WorkOrderTable() {
	const dispatch = useAppDispatch();
	const router = useRouter();
	const { items, loading, error, pagination, filters, clearError } =
		useEntityList((state) => state.workOrder, clearWorkOrderError);

	const [search, setSearch] = React.useState(filters.search);
	const [status, setStatus] = React.useState(filters.status || 'all');
	const [workType, setWorkType] = React.useState(filters.workType || 'all');
	const [deletingWorkOrder, setDeletingWorkOrder] =
		React.useState<WorkOrder | null>(null);

	const loadWorkOrders = React.useCallback(
		(page: number, limit: number) => {
			void dispatch(
				fetchWorkOrders({
					page,
					limit,
					search: filters.search || undefined,
					status: filters.status || undefined,
					workType: filters.workType || undefined,
				})
			);
		},
		[dispatch, filters.search, filters.status, filters.workType]
	);

	React.useEffect(() => {
		const timer = setTimeout(() => {
			dispatch(
				setWorkOrderFilters({
					search,
					status: status === 'all' ? '' : (status as WorkOrderStatus),
					workType: workType === 'all' ? '' : (workType as WorkType),
				})
			);
		}, 300);
		return () => clearTimeout(timer);
	}, [dispatch, search, status, workType]);

	React.useEffect(() => {
		loadWorkOrders(1, pagination.limit);
	}, [
		filters.search,
		filters.status,
		filters.workType,
		pagination.limit,
		loadWorkOrders,
	]);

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

	const handleDelete = async (workOrder: WorkOrder) => {
		const result = await dispatch(deleteWorkOrder(workOrder._id));
		if (deleteWorkOrder.fulfilled.match(result)) {
			toast.success('Work order deleted successfully.');
			setDeletingWorkOrder(null);
			loadWorkOrders(pagination.page, pagination.limit);
		}
	};

	return (
		<div className="space-y-4">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<div className="flex flex-1 flex-col gap-2 sm:flex-row">
					<div className="relative flex-1 sm:max-w-sm">
						<Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							placeholder="Search work orders..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="pl-9"
						/>
					</div>
					<Select value={status} onValueChange={setStatus}>
						<SelectTrigger className="sm:w-[180px]">
							<SelectValue placeholder="Status" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All statuses</SelectItem>
							{workOrderStatusOptions.map((option) => (
								<SelectItem key={option.value} value={option.value}>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					<Select value={workType} onValueChange={setWorkType}>
						<SelectTrigger className="sm:w-[160px]">
							<SelectValue placeholder="Work type" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All types</SelectItem>
							{workTypeOptions.map((option) => (
								<SelectItem key={option.value} value={option.value}>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
				<Button asChild>
					<Link href="/work-orders/new">
						<Plus className="mr-2 size-4" />
						Create Work Order
					</Link>
				</Button>
			</div>

			<div className="rounded-lg border">
				<Table>
					<TableHeader>
						<TableRow animated={false}>
							<TableHead>WO #</TableHead>
							<TableHead>Type</TableHead>
							<TableHead>Status</TableHead>
							<TableHead>Opened</TableHead>
							<TableHead>Closed</TableHead>
							<TableHead className="w-[70px] text-right">Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{loading && items.length === 0 ? (
							<TableRow>
								<TableCell colSpan={6} className="h-24 text-center">
									<Spinner className="mx-auto size-6" />
								</TableCell>
							</TableRow>
						) : items.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={6}
									className="h-24 text-center text-muted-foreground"
								>
									No work orders found.
								</TableCell>
							</TableRow>
						) : (
							items.map((workOrder) => (
								<TableRow key={workOrder._id}>
									<TableCell className="font-mono font-medium">
										{workOrder.workOrderNumber}
									</TableCell>
									<TableCell>{workTypeLabels[workOrder.workType]}</TableCell>
									<TableCell>
										<WorkOrderStatusBadge status={workOrder.status} />
									</TableCell>
									<TableCell className="text-muted-foreground">
										{formatDate(String(workOrder.openDate))}
									</TableCell>
									<TableCell className="text-muted-foreground">
										{workOrder.closeDate
											? formatDate(String(workOrder.closeDate))
											: '—'}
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
														router.push(`/work-orders/${workOrder._id}`)
													}
												>
													<Eye className="mr-2 size-4" />
													View
												</DropdownMenuItem>
												<DropdownMenuItem
													onClick={() =>
														router.push(`/work-orders/${workOrder._id}/edit`)
													}
												>
													<Pencil className="mr-2 size-4" />
													Edit
												</DropdownMenuItem>
												<DropdownMenuSeparator />
												<DropdownMenuItem
													className="text-destructive focus:text-destructive"
													onClick={() => setDeletingWorkOrder(workOrder)}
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
					onPageChange={(page) => loadWorkOrders(page, pagination.limit)}
					onPageSizeChange={(limit) => loadWorkOrders(1, limit)}
				/>
			</div>

			<WorkOrderDeleteDialog
				workOrder={deletingWorkOrder}
				open={Boolean(deletingWorkOrder)}
				onOpenChange={(open) => {
					if (!open) setDeletingWorkOrder(null);
				}}
				onConfirm={handleDelete}
			/>
		</div>
	);
}
