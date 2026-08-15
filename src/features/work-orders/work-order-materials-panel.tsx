'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Plus, Trash2 } from 'lucide-react';
import { z } from 'zod';
import { formatCurrency } from '@/lib/format';
import type { SparePart, WorkOrderMaterial } from '@/types';
import { apiClient } from '@/utils/api-client';
import { moneySchema, nonNegativeIntSchema } from '@/schemas/fields.schema';
import { objectIdSchema } from '@/schemas/common.schema';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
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
import { Controller } from 'react-hook-form';

const addMaterialSchema = z.object({
	sparePartId: objectIdSchema,
	quantity: nonNegativeIntSchema,
	purchasePrice: moneySchema,
	salePrice: moneySchema,
});

type AddMaterialInput = z.infer<typeof addMaterialSchema>;

interface WorkOrderMaterialsPanelProps {
	workOrderId: string;
	materials: WorkOrderMaterial[];
	onUpdated: () => void;
	readOnly?: boolean;
}

export function WorkOrderMaterialsPanel({
	workOrderId,
	materials,
	onUpdated,
	readOnly = false,
}: WorkOrderMaterialsPanelProps) {
	const [open, setOpen] = React.useState(false);
	const [spareParts, setSpareParts] = React.useState<SparePart[]>([]);
	const [removingId, setRemovingId] = React.useState<string | null>(null);

	const form = useForm<AddMaterialInput>({
		resolver: zodResolver(addMaterialSchema),
		defaultValues: {
			sparePartId: '',
			quantity: 1,
			purchasePrice: 0,
			salePrice: 0,
		},
	});

	React.useEffect(() => {
		if (!open) return;
		async function loadParts() {
			const response = await apiClient<{ data: SparePart[] }>(
				'/api/spare-parts?limit=100'
			);
			if (response.success) setSpareParts(response.data.data);
		}
		void loadParts();
	}, [open]);

	const handleSparePartChange = (sparePartId: string) => {
		form.setValue('sparePartId', sparePartId);
		const part = spareParts.find((p) => p._id === sparePartId);
		if (part) {
			form.setValue('purchasePrice', part.purchasePrice);
			form.setValue('salePrice', part.salePrice);
		}
	};

	const onSubmit = form.handleSubmit(async (data) => {
		const response = await apiClient(
			`/api/work-orders/${workOrderId}/materials`,
			{
				method: 'POST',
				body: JSON.stringify(data),
			}
		);
		if (response.success) {
			toast.success('Material added.');
			setOpen(false);
			form.reset();
			onUpdated();
		} else {
			toast.error(response.message);
		}
	});

	const handleRemove = async (materialId: string) => {
		setRemovingId(materialId);
		const response = await apiClient(
			`/api/work-orders/${workOrderId}/materials/${materialId}`,
			{ method: 'DELETE' }
		);
		setRemovingId(null);
		if (response.success) {
			toast.success('Material removed.');
			onUpdated();
		} else {
			toast.error(response.message);
		}
	};

	const total = materials.reduce(
		(sum, item) => sum + item.quantity * item.salePrice,
		0
	);

	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between space-y-0">
				<CardTitle className="text-base">Materials</CardTitle>
				{!readOnly ? (
					<Dialog open={open} onOpenChange={setOpen}>
						<DialogTrigger asChild>
							<Button size="sm" variant="outline">
								<Plus className="mr-2 size-4" />
								Add Material
							</Button>
						</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Add Material</DialogTitle>
							</DialogHeader>
							<form onSubmit={onSubmit} className="space-y-4">
								<Field data-invalid={!!form.formState.errors.sparePartId}>
									<FieldLabel>Spare Part</FieldLabel>
									<Controller
										control={form.control}
										name="sparePartId"
										render={({ field }) => (
											<Select
												value={field.value}
												onValueChange={handleSparePartChange}
											>
												<SelectTrigger className="w-full">
													<SelectValue placeholder="Select spare part" />
												</SelectTrigger>
												<SelectContent>
													{spareParts.map((part) => (
														<SelectItem key={part._id} value={part._id}>
															{part.itemCode} · {part.description}
														</SelectItem>
													))}
												</SelectContent>
											</Select>
										)}
									/>
									<FieldError errors={[form.formState.errors.sparePartId]} />
								</Field>

								<div className="grid gap-4 sm:grid-cols-3">
									<Field data-invalid={!!form.formState.errors.quantity}>
										<FieldLabel>Quantity</FieldLabel>
										<Input
											type="number"
											min={1}
											{...form.register('quantity', { valueAsNumber: true })}
										/>
										<FieldError errors={[form.formState.errors.quantity]} />
									</Field>
									<Field>
										<FieldLabel>Purchase Price</FieldLabel>
										<Input
											type="number"
											step="0.01"
											min={0}
											{...form.register('purchasePrice', { valueAsNumber: true })}
										/>
									</Field>
									<Field>
										<FieldLabel>Sale Price</FieldLabel>
										<Input
											type="number"
											step="0.01"
											min={0}
											{...form.register('salePrice', { valueAsNumber: true })}
										/>
									</Field>
								</div>

								<DialogFooter>
									<Button type="submit" disabled={form.formState.isSubmitting}>
										Add Material
									</Button>
								</DialogFooter>
							</form>
						</DialogContent>
					</Dialog>
				) : null}
			</CardHeader>
			<CardContent>
				<div className="rounded-lg border">
					<Table>
						<TableHeader>
							<TableRow animated={false}>
								<TableHead>Part ID</TableHead>
								<TableHead>Qty</TableHead>
								<TableHead>Purchase</TableHead>
								<TableHead>Sale</TableHead>
								<TableHead className="text-right">Line Total</TableHead>
								{!readOnly ? (
									<TableHead className="w-[60px]" />
								) : null}
							</TableRow>
						</TableHeader>
						<TableBody>
							{materials.length === 0 ? (
								<TableRow>
									<TableCell
										colSpan={readOnly ? 5 : 6}
										className="h-20 text-center text-muted-foreground"
									>
										No materials recorded.
									</TableCell>
								</TableRow>
							) : (
								materials.map((material) => (
									<TableRow key={material._id}>
										<TableCell className="font-mono text-xs">
											{material.sparePartId.slice(-8)}
										</TableCell>
										<TableCell>{material.quantity}</TableCell>
										<TableCell>
											{formatCurrency(material.purchasePrice)}
										</TableCell>
										<TableCell>{formatCurrency(material.salePrice)}</TableCell>
										<TableCell className="text-right font-medium">
											{formatCurrency(material.quantity * material.salePrice)}
										</TableCell>
										{!readOnly ? (
											<TableCell>
												<Button
													variant="ghost"
													size="icon"
													className="size-8 text-destructive"
													disabled={removingId === material._id}
													onClick={() => handleRemove(material._id)}
												>
													<Trash2 className="size-4" />
												</Button>
											</TableCell>
										) : null}
									</TableRow>
								))
							)}
						</TableBody>
					</Table>
				</div>
				{materials.length > 0 ? (
					<div className="mt-3 flex justify-end text-sm font-medium">
						Materials total: {formatCurrency(total)}
					</div>
				) : null}
			</CardContent>
		</Card>
	);
}
