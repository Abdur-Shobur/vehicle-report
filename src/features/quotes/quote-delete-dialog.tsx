'use client';

import type { Quote } from '@/types';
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

interface QuoteDeleteDialogProps {
	quote: Quote | null;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onConfirm: (quote: Quote) => void;
}

export function QuoteDeleteDialog({
	quote,
	open,
	onOpenChange,
	onConfirm,
}: QuoteDeleteDialogProps) {
	if (!quote) return null;

	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Delete quote?</AlertDialogTitle>
					<AlertDialogDescription>
						This will permanently delete quote{' '}
						<span className="font-medium text-foreground">
							{quote.quoteNumber}
						</span>{' '}
						(revision {quote.revisionNumber}). This action cannot be undone.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction
						className="bg-destructive text-white hover:bg-destructive/90"
						onClick={() => onConfirm(quote)}
					>
						Delete
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
