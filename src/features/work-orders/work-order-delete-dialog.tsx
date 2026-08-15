'use client';

import type { WorkOrder } from '@/types';
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface WorkOrderDeleteDialogProps {
	workOrder: WorkOrder | null;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onConfirm: (workOrder: WorkOrder) => void;
}

export function WorkOrderDeleteDialog({
	workOrder,
	open,
	onOpenChange,
	onConfirm,
}: WorkOrderDeleteDialogProps) {
	if (!workOrder) return null;

	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Delete work order?</AlertDialogTitle>
					<AlertDialogDescription>
						This will permanently delete work order{' '}
						<span className="font-medium text-foreground">
							{workOrder.workOrderNumber}
						</span>{' '}
						including all materials and labor entries. This action cannot be
						undone.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction
						className="bg-destructive text-white hover:bg-destructive/90"
						onClick={() => onConfirm(workOrder)}
					>
						Delete
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
