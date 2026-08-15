'use client';

import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import type { SparePart } from '@/types';
import { optionalString } from '@/schemas/fields.schema';
import { useAppDispatch } from '@/store/hooks';
import { adjustSparePartStock } from '@/store/slices/warehouse.slice';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';

const stockFormSchema = z.object({
	adjustmentType: z.enum(['add', 'remove']),
	quantity: z.coerce.number().int().positive('Quantity must be greater than 0'),
	reason: optionalString,
});

type StockFormInput = z.infer<typeof stockFormSchema>;

interface SparePartStockDialogProps {
	sparePart: SparePart | null;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onAdjusted: () => void;
}

export function SparePartStockDialog({
	sparePart,
	open,
	onOpenChange,
	onAdjusted,
}: SparePartStockDialogProps) {
	const dispatch = useAppDispatch();
	const form = useForm<StockFormInput>({
		resolver: zodResolver(stockFormSchema),
		defaultValues: {
			adjustmentType: 'add',
			quantity: 1,
			reason: '',
		},
	});

	React.useEffect(() => {
		if (!open) {
			form.reset({
				adjustmentType: 'add',
				quantity: 1,
				reason: '',
			});
		}
	}, [open, form]);

	const onSubmit = form.handleSubmit(async (data) => {
		if (!sparePart) return;
		const quantity =
			data.adjustmentType === 'add' ? data.quantity : -data.quantity;
		const result = await dispatch(
			adjustSparePartStock({
				id: sparePart._id,
				quantity,
				reason: data.reason,
			})
		);
		if (adjustSparePartStock.fulfilled.match(result)) {
			toast.success('Stock adjusted successfully.');
			onOpenChange(false);
			onAdjusted();
		} else {
			toast.error('Failed to adjust stock.');
		}
	});

	if (!sparePart) return null;

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Adjust Stock</DialogTitle>
				</DialogHeader>
				<form onSubmit={onSubmit} className="space-y-4">
					<p className="text-sm text-muted-foreground">
						Current stock for{' '}
						<span className="font-medium text-foreground">
							{sparePart.itemCode}
						</span>
						: {sparePart.stockQty} units
					</p>

					<div className="grid gap-4 sm:grid-cols-2">
						<Field>
							<FieldLabel>Adjustment Type</FieldLabel>
							<Controller
								control={form.control}
								name="adjustmentType"
								render={({ field }) => (
									<Select value={field.value} onValueChange={field.onChange}>
										<SelectTrigger className="w-full">
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="add">Add stock</SelectItem>
											<SelectItem value="remove">Remove stock</SelectItem>
										</SelectContent>
									</Select>
								)}
							/>
						</Field>

						<Field data-invalid={!!form.formState.errors.quantity}>
							<FieldLabel>Quantity</FieldLabel>
							<Input
								type="number"
								min={1}
								{...form.register('quantity', { valueAsNumber: true })}
							/>
							<FieldError errors={[form.formState.errors.quantity]} />
						</Field>
					</div>

					<Field>
						<FieldLabel>Reason (optional)</FieldLabel>
						<Textarea
							rows={2}
							placeholder="e.g. Received shipment, used on work order..."
							{...form.register('reason')}
						/>
					</Field>

					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							onClick={() => onOpenChange(false)}
						>
							Cancel
						</Button>
						<Button type="submit" disabled={form.formState.isSubmitting}>
							Apply Adjustment
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
