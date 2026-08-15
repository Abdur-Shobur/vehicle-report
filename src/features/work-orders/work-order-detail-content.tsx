'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
	ClipboardList,
	Pencil,
	RotateCcw,
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/format';
import type { Customer, Vehicle, WorkOrderStatus } from '@/types';
import { apiClient } from '@/utils/api-client';
import { PageHeader } from '@/components/shared/page-header';
import { WorkOrderDeleteDialog } from '@/features/work-orders/work-order-delete-dialog';
import { WorkOrderLaborPanel } from '@/features/work-orders/work-order-labor-panel';
import { WorkOrderMaterialsPanel } from '@/features/work-orders/work-order-materials-panel';
import { WorkOrderStatusBadge } from '@/features/work-orders/work-order-status-badge';
import { WorkOrderTimeline } from '@/features/work-orders/work-order-timeline';
import {
	calculateLaborHours,
	calculateMaterialsTotal,
	workOrderStatusOptions,
	workTypeLabels,
	type WorkOrderWithDetails,
} from '@/features/work-orders/work-order-utils';
import { useAppDispatch, useEntityDetail, useEntityMutation } from '@/store/hooks';
import {
	changeWorkOrderStatus,
	clearWorkOrderDetailError,
	clearWorkOrderMutationError,
	deleteWorkOrder,
	fetchWorkOrderById,
} from '@/store/slices/work-order.slice';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from '@/components/ui/empty';

interface WorkOrderDetailContentProps {
	workOrderId: string;
}

export function WorkOrderDetailContent({
	workOrderId,
}: WorkOrderDetailContentProps) {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const {
		selected,
		loading,
		error: detailError,
		clearError: clearDetailError,
	} = useEntityDetail((state) => state.workOrder, clearWorkOrderDetailError);
	const {
		loading: actionLoading,
		error: mutationError,
		clearError: clearMutationError,
	} = useEntityMutation((state) => state.workOrder, clearWorkOrderMutationError);
	const workOrder = selected as WorkOrderWithDetails | null;
	const [customer, setCustomer] = React.useState<Customer | null>(null);
	const [vehicle, setVehicle] = React.useState<Vehicle | null>(null);
	const [deleteOpen, setDeleteOpen] = React.useState(false);
	const [pendingStatus, setPendingStatus] =
		React.useState<WorkOrderStatus | null>(null);

	const refresh = React.useCallback(() => {
		void dispatch(fetchWorkOrderById(workOrderId));
	}, [dispatch, workOrderId]);

	React.useEffect(() => {
		refresh();
	}, [refresh]);

	React.useEffect(() => {
		const error = detailError ?? mutationError;
		if (error) {
			toast.error(error);
			if (detailError) clearDetailError();
			if (mutationError) clearMutationError();
		}
	}, [detailError, mutationError, clearDetailError, clearMutationError]);

	React.useEffect(() => {
		if (!workOrder?.customerId) return;
		const customerId = workOrder.customerId;
		async function loadCustomer() {
			const response = await apiClient<Customer>(`/api/customers/${customerId}`);
			if (response.success) setCustomer(response.data);
		}
		void loadCustomer();
	}, [workOrder?.customerId]);

	React.useEffect(() => {
		if (!workOrder?.vehicleId) return;
		const vehicleId = workOrder.vehicleId;
		async function loadVehicle() {
			const response = await apiClient<Vehicle>(`/api/vehicles/${vehicleId}`);
			if (response.success) setVehicle(response.data);
		}
		void loadVehicle();
	}, [workOrder?.vehicleId]);

	const handleStatusChange = async (status?: WorkOrderStatus) => {
		const nextStatus = status ?? pendingStatus ?? workOrder!.status;
		if (!workOrder || nextStatus === workOrder.status) return;
		const result = await dispatch(
			changeWorkOrderStatus({ id: workOrder._id, status: nextStatus })
		);
		if (changeWorkOrderStatus.fulfilled.match(result)) {
			toast.success('Status updated.');
			setPendingStatus(null);
			refresh();
		}
	};

	const handleDelete = async () => {
		if (!workOrder) return;
		const result = await dispatch(deleteWorkOrder(workOrder._id));
		if (deleteWorkOrder.fulfilled.match(result)) {
			toast.success('Work order deleted successfully.');
			router.push('/work-orders');
		}
	};

	if (loading && !workOrder) {
		return (
			<div className="flex justify-center py-20">
				<Spinner className="size-8" />
			</div>
		);
	}

	if (!workOrder) {
		return (
			<Empty className="py-16">
				<EmptyHeader>
					<EmptyMedia variant="icon">
						<ClipboardList />
					</EmptyMedia>
					<EmptyTitle>Work order not found</EmptyTitle>
					<EmptyDescription>
						This work order may have been deleted or the link is invalid.
					</EmptyDescription>
				</EmptyHeader>
				<Button asChild className="mt-4">
					<Link href="/work-orders">Back to work orders</Link>
				</Button>
			</Empty>
		);
	}

	const isClosed = workOrder.status === 'CLOSED';
	const materials = workOrder.materials ?? [];
	const laborEntries = workOrder.laborEntries ?? [];
	const displayStatus = pendingStatus ?? workOrder.status;

	return (
		<div className="flex min-w-0 flex-col gap-6">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
				<div className="space-y-2">
					<PageHeader
						title={`Work Order ${workOrder.workOrderNumber}`}
						description={workTypeLabels[workOrder.workType]}
					/>
					<WorkOrderStatusBadge status={workOrder.status} />
				</div>
				<div className="flex flex-wrap items-center gap-2">
					{!isClosed ? (
						<>
							<Select
								value={displayStatus}
								onValueChange={(value) =>
									setPendingStatus(value as WorkOrderStatus)
								}
							>
								<SelectTrigger className="w-[200px]">
									<SelectValue placeholder="Change status" />
								</SelectTrigger>
								<SelectContent>
									{workOrderStatusOptions.map((option) => (
										<SelectItem key={option.value} value={option.value}>
											{option.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
							<Button
								variant="outline"
								disabled={
									actionLoading ||
									displayStatus === workOrder.status
								}
								onClick={() => handleStatusChange()}
							>
								Update Status
							</Button>
						</>
					) : (
						<Button
							variant="outline"
							disabled={actionLoading}
							onClick={() => handleStatusChange('OPEN')}
						>
							<RotateCcw className="mr-2 size-4" />
							Reopen
						</Button>
					)}
					<Button variant="outline" asChild>
						<Link href={`/work-orders/${workOrderId}/edit`}>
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
					<WorkOrderMaterialsPanel
						workOrderId={workOrderId}
						materials={materials}
						onUpdated={refresh}
						readOnly={isClosed}
					/>
					<WorkOrderLaborPanel
						workOrderId={workOrderId}
						laborEntries={laborEntries}
						onUpdated={refresh}
						readOnly={isClosed}
					/>
					{workOrder.notes ? (
						<Card>
							<CardHeader>
								<CardTitle className="text-base">Notes</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="whitespace-pre-wrap text-sm text-muted-foreground">
									{workOrder.notes}
								</p>
							</CardContent>
						</Card>
					) : null}
					<WorkOrderTimeline workOrderId={workOrderId} />
				</div>

				<div className="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle className="text-base">Summary</CardTitle>
						</CardHeader>
						<CardContent className="space-y-3 text-sm">
							<div className="flex justify-between">
								<span className="text-muted-foreground">Materials</span>
								<span>{formatCurrency(calculateMaterialsTotal(materials))}</span>
							</div>
							<div className="flex justify-between">
								<span className="text-muted-foreground">Labor hours</span>
								<span>{calculateLaborHours(laborEntries).toFixed(2)} h</span>
							</div>
							<div className="flex justify-between border-t pt-2">
								<span className="text-muted-foreground">Opened</span>
								<span>{formatDate(String(workOrder.openDate))}</span>
							</div>
							{workOrder.closeDate ? (
								<div className="flex justify-between">
									<span className="text-muted-foreground">Closed</span>
									<span>{formatDate(String(workOrder.closeDate))}</span>
								</div>
							) : null}
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle className="text-base">Customer</CardTitle>
						</CardHeader>
						<CardContent className="space-y-2 text-sm">
							<p className="font-medium">
								{customer?.companyName ?? 'Loading...'}
							</p>
							{customer ? (
								<Button variant="link" className="h-auto p-0" asChild>
									<Link href={`/customers/${customer._id}`}>View customer</Link>
								</Button>
							) : null}
						</CardContent>
					</Card>

					{workOrder.vehicleId && vehicle?._id === workOrder.vehicleId ? (
						<Card>
							<CardHeader>
								<CardTitle className="text-base">Vehicle</CardTitle>
							</CardHeader>
							<CardContent className="space-y-1 text-sm">
								<p className="font-medium">{vehicle.plateNumber}</p>
								<p className="text-muted-foreground">
									{vehicle.brand} {vehicle.model}
								</p>
							</CardContent>
						</Card>
					) : null}

					{workOrder.quoteId ? (
						<Card>
							<CardHeader>
								<CardTitle className="text-base">Linked Quote</CardTitle>
							</CardHeader>
							<CardContent>
								<Button variant="link" className="h-auto p-0" asChild>
									<Link href={`/quotes/${workOrder.quoteId}`}>View quote</Link>
								</Button>
							</CardContent>
						</Card>
					) : null}
				</div>
			</div>

			<WorkOrderDeleteDialog
				workOrder={workOrder}
				open={deleteOpen}
				onOpenChange={setDeleteOpen}
				onConfirm={handleDelete}
			/>
		</div>
	);
}
