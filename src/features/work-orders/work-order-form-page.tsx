'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import {
	createWorkOrderSchema,
	updateWorkOrderSchema,
	type CreateWorkOrderInput,
} from '@/schemas/work-order.schema';
import {
	defaultWorkOrderFormValues,
	type WorkOrderWithDetails,
} from '@/features/work-orders/work-order-utils';
import { WorkOrderFormFields } from '@/features/work-orders/work-order-form-fields';
import { PageHeader } from '@/components/shared/page-header';
import { useAppDispatch, useEntityDetail } from '@/store/hooks';
import {
	clearWorkOrderDetailError,
	createWorkOrder,
	fetchWorkOrderById,
	updateWorkOrder,
} from '@/store/slices/work-order.slice';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';

interface WorkOrderFormPageProps {
	mode: 'create' | 'edit';
	workOrderId?: string;
}

export function WorkOrderFormPage({ mode, workOrderId }: WorkOrderFormPageProps) {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const { selected, loading } = useEntityDetail(
		(state) => state.workOrder,
		clearWorkOrderDetailError
	);
	const isEdit = mode === 'edit';
	const workOrder = selected as WorkOrderWithDetails | null;

	const form = useForm<CreateWorkOrderInput>({
		resolver: zodResolver(
			isEdit ? updateWorkOrderSchema.omit({ id: true }) : createWorkOrderSchema
		),
		defaultValues: defaultWorkOrderFormValues,
	});

	React.useEffect(() => {
		if (isEdit && workOrderId) {
			void dispatch(fetchWorkOrderById(workOrderId));
		}
	}, [dispatch, isEdit, workOrderId]);

	React.useEffect(() => {
		if (isEdit && workOrder && workOrder._id === workOrderId) {
			form.reset({
				customerId: workOrder.customerId,
				vehicleId: workOrder.vehicleId,
				quoteId: workOrder.quoteId,
				responsibleUserId: workOrder.responsibleUserId,
				workType: workOrder.workType,
				notes: workOrder.notes ?? '',
			});
		}
	}, [isEdit, workOrder, workOrderId, form]);

	const onSubmit = form.handleSubmit(async (data) => {
		if (isEdit && workOrderId) {
			const result = await dispatch(updateWorkOrder({ ...data, id: workOrderId }));
			if (updateWorkOrder.fulfilled.match(result)) {
				toast.success('Work order updated successfully.');
				router.push(`/work-orders/${workOrderId}`);
			} else {
				toast.error('Failed to update work order.');
			}
			return;
		}

		const result = await dispatch(createWorkOrder(data));
		if (createWorkOrder.fulfilled.match(result)) {
			toast.success('Work order created successfully.');
			router.push(`/work-orders/${result.payload._id}`);
		} else {
			toast.error('Failed to create work order.');
		}
	});

	if (isEdit && loading && !workOrder) {
		return (
			<div className="flex justify-center py-20">
				<Spinner className="size-8" />
			</div>
		);
	}

	return (
		<div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
			<div className="flex items-center gap-3">
				<Button variant="ghost" size="icon" asChild>
					<Link
						href={
							isEdit && workOrderId
								? `/work-orders/${workOrderId}`
								: '/work-orders'
						}
					>
						<ArrowLeft className="size-4" />
					</Link>
				</Button>
				<PageHeader
					title={isEdit ? 'Edit Work Order' : 'Create Work Order'}
					description={
						isEdit
							? 'Update work order details and assignments.'
							: 'Open a new work order for shop floor operations.'
					}
				/>
			</div>

			<Card>
				<CardContent className="pt-6">
					<form onSubmit={onSubmit} className="space-y-6">
						<WorkOrderFormFields form={form} />
						<div className="flex justify-end gap-2">
							<Button type="button" variant="outline" asChild>
								<Link
									href={
										isEdit && workOrderId
											? `/work-orders/${workOrderId}`
											: '/work-orders'
									}
								>
									Cancel
								</Link>
							</Button>
							<Button type="submit" disabled={form.formState.isSubmitting}>
								{isEdit ? 'Save Work Order' : 'Create Work Order'}
							</Button>
						</div>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
