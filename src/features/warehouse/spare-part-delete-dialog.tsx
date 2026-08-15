'use client';

import type { SparePart } from '@/types';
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

interface SparePartDeleteDialogProps {
	sparePart: SparePart | null;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onConfirm: (sparePart: SparePart) => void;
}

export function SparePartDeleteDialog({
	sparePart,
	open,
	onOpenChange,
	onConfirm,
}: SparePartDeleteDialogProps) {
	if (!sparePart) return null;

	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Delete spare part?</AlertDialogTitle>
					<AlertDialogDescription>
						This will permanently delete{' '}
						<span className="font-medium text-foreground">
							{sparePart.itemCode}
						</span>{' '}
						({sparePart.description}). This action cannot be undone.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction
						className="bg-destructive text-white hover:bg-destructive/90"
						onClick={() => onConfirm(sparePart)}
					>
						Delete
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
