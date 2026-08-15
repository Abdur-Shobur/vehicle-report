'use client';

import { Plus, Trash2 } from 'lucide-react';
import type { CreateQuoteInput } from '@/schemas/quote.schema';
import {
	calculateLineTotal,
	calculateQuoteSummary,
	defaultQuoteItem,
	quoteItemTypeOptions,
} from '@/features/quotes/quote-utils';
import { formatCurrency } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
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
import { Controller, useFieldArray, type UseFormReturn } from 'react-hook-form';

interface QuoteItemsEditorProps {
	form: UseFormReturn<CreateQuoteInput>;
}

export function QuoteItemsEditor({ form }: QuoteItemsEditorProps) {
	const { control, register, watch, setValue, formState: { errors } } = form;
	const { fields, append, remove } = useFieldArray({
		control,
		name: 'items',
	});

	const items = watch('items') ?? [];

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h3 className="text-sm font-medium">Line Items</h3>
				<Button
					type="button"
					variant="outline"
					size="sm"
					onClick={() => append(defaultQuoteItem())}
				>
					<Plus className="mr-2 size-4" />
					Add Item
				</Button>
			</div>

			<div className="rounded-lg border">
				<Table>
					<TableHeader>
						<TableRow animated={false}>
							<TableHead>Type</TableHead>
							<TableHead>Code</TableHead>
							<TableHead>Description</TableHead>
							<TableHead className="w-24">Qty</TableHead>
							<TableHead className="w-28">Unit Price</TableHead>
							<TableHead className="w-28">Total</TableHead>
							<TableHead className="w-12" />
						</TableRow>
					</TableHeader>
					<TableBody>
						{fields.length === 0 ? (
							<TableRow>
								<TableCell colSpan={7} className="h-20 text-center text-muted-foreground">
									No line items. Add at least one item.
								</TableCell>
							</TableRow>
						) : (
							fields.map((field, index) => {
								const quantity = Number(items[index]?.quantity ?? 0);
								const unitPrice = Number(items[index]?.unitPrice ?? 0);
								const lineTotal = calculateLineTotal(quantity, unitPrice);

								return (
									<TableRow key={field.id}>
										<TableCell>
											<Controller
												control={control}
												name={`items.${index}.itemType`}
												render={({ field: itemField }) => (
													<Select
														value={itemField.value}
														onValueChange={itemField.onChange}
													>
														<SelectTrigger className="w-[130px]">
															<SelectValue />
														</SelectTrigger>
														<SelectContent>
															{quoteItemTypeOptions.map((option) => (
																<SelectItem key={option.value} value={option.value}>
																	{option.label}
																</SelectItem>
															))}
														</SelectContent>
													</Select>
												)}
											/>
										</TableCell>
										<TableCell>
											<Input
												{...register(`items.${index}.itemCode`)}
												placeholder="Code"
											/>
										</TableCell>
										<TableCell>
											<Input
												{...register(`items.${index}.description`)}
												placeholder="Description"
											/>
											<FieldError errors={[errors.items?.[index]?.description]} />
										</TableCell>
										<TableCell>
											<Input
												type="number"
												min={0}
												{...register(`items.${index}.quantity`, {
													valueAsNumber: true,
													onChange: (e) => {
														const qty = Number(e.target.value);
														const price = Number(items[index]?.unitPrice ?? 0);
														setValue(
															`items.${index}.totalPrice`,
															calculateLineTotal(qty, price)
														);
													},
												})}
											/>
										</TableCell>
										<TableCell>
											<Input
												type="number"
												min={0}
												step="0.01"
												{...register(`items.${index}.unitPrice`, {
													valueAsNumber: true,
													onChange: (e) => {
														const price = Number(e.target.value);
														const qty = Number(items[index]?.quantity ?? 0);
														setValue(
															`items.${index}.totalPrice`,
															calculateLineTotal(qty, price)
														);
													},
												})}
											/>
										</TableCell>
										<TableCell className="font-medium">
											{formatCurrency(lineTotal)}
										</TableCell>
										<TableCell>
											<Button
												type="button"
												variant="ghost"
												size="icon"
												className="size-8"
												onClick={() => remove(index)}
												disabled={fields.length === 1}
											>
												<Trash2 className="size-4" />
											</Button>
										</TableCell>
									</TableRow>
								);
							})
						)}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}

interface QuoteTotalsSummaryProps {
	form: UseFormReturn<CreateQuoteInput>;
}

export function QuoteTotalsSummary({ form }: QuoteTotalsSummaryProps) {
	const items = form.watch('items') ?? [];
	const taxAmount = Number(form.watch('taxAmount') ?? 0);
	const { subtotal, totalAmount } = calculateQuoteSummary(items, taxAmount);

	return (
		<div className="ml-auto w-full max-w-xs space-y-2 text-sm">
			<div className="flex justify-between">
				<span className="text-muted-foreground">Subtotal</span>
				<span>{formatCurrency(subtotal)}</span>
			</div>
			<Field>
				<FieldLabel htmlFor="taxAmount">Tax Amount</FieldLabel>
				<Input
					id="taxAmount"
					type="number"
					min={0}
					step="0.01"
					{...form.register('taxAmount', { valueAsNumber: true })}
				/>
			</Field>
			<div className="flex justify-between border-t pt-2 text-base font-semibold">
				<span>Total</span>
				<span>{formatCurrency(totalAmount)}</span>
			</div>
		</div>
	);
}
