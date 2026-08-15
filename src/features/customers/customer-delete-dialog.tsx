'use client';

import type { Customer } from '@/types';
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

interface CustomerDeleteDialogProps {
	customer: Customer | null;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onConfirm: (customer: Customer) => void;
}

export function CustomerDeleteDialog({
	customer,
	open,
	onOpenChange,
	onConfirm,
}: CustomerDeleteDialogProps) {
	if (!customer) return null;

	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Delete customer?</AlertDialogTitle>
					<AlertDialogDescription>
						This will permanently delete{' '}
						<span className="font-medium text-foreground">
							{customer.companyName}
						</span>{' '}
						({customer.customerCode}). This action cannot be undone.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction
						className="bg-destructive text-white hover:bg-destructive/90"
						onClick={() => onConfirm(customer)}
					>
						Delete
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
