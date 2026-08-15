'use client';

import * as React from 'react';
import type { CreateSparePartInput } from '@/schemas/warehouse.schema';
import type { Supplier } from '@/types';
import { apiClient } from '@/utils/api-client';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { Controller, type UseFormReturn } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchSparePartCategories } from '@/store/slices/warehouse.slice';

interface SparePartFormFieldsProps {
	form: UseFormReturn<CreateSparePartInput>;
}

export function SparePartFormFields({ form }: SparePartFormFieldsProps) {
	const dispatch = useAppDispatch();
	const categories = useAppSelector(
		(state) => state.warehouse?.categories.data ?? []
	);
	const [suppliers, setSuppliers] = React.useState<Supplier[]>([]);
	const {
		control,
		register,
		formState: { errors },
	} = form;

	React.useEffect(() => {
		void dispatch(fetchSparePartCategories());
	}, [dispatch]);

	React.useEffect(() => {
		async function loadSuppliers() {
			const response = await apiClient<{ data: Supplier[] }>(
				'/api/suppliers?limit=100'
			);
			if (response.success) setSuppliers(response.data.data);
		}
		void loadSuppliers();
	}, []);

	return (
		<div className="grid gap-4">
			<div className="grid gap-4 sm:grid-cols-2">
				<Field data-invalid={!!errors.itemCode}>
					<FieldLabel htmlFor="item-code">Item Code</FieldLabel>
					<Input
						id="item-code"
						placeholder="e.g. SP-001"
						{...register('itemCode')}
					/>
					<FieldError errors={[errors.itemCode]} />
				</Field>

				<Field>
					<FieldLabel>Category</FieldLabel>
					<Controller
						control={control}
						name="categoryId"
						render={({ field }) => (
							<Select
								value={field.value || 'none'}
								onValueChange={(value) =>
									field.onChange(value === 'none' ? undefined : value)
								}
							>
								<SelectTrigger className="w-full">
									<SelectValue placeholder="Select category" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="none">No category</SelectItem>
									{categories.map((category) => (
										<SelectItem key={category._id} value={category._id}>
											{category.name}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						)}
					/>
				</Field>
			</div>

			<Field data-invalid={!!errors.description}>
				<FieldLabel htmlFor="description">Description</FieldLabel>
				<Textarea
					id="description"
					placeholder="Part description..."
					rows={2}
					{...register('description')}
				/>
				<FieldError errors={[errors.description]} />
			</Field>

			<Field>
				<FieldLabel>Supplier</FieldLabel>
				<Controller
					control={control}
					name="supplierId"
					render={({ field }) => (
						<Select
							value={field.value || 'none'}
							onValueChange={(value) =>
								field.onChange(value === 'none' ? undefined : value)
							}
						>
							<SelectTrigger className="w-full">
								<SelectValue placeholder="Select supplier" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="none">No supplier</SelectItem>
								{suppliers.map((supplier) => (
									<SelectItem key={supplier._id} value={supplier._id}>
										{supplier.companyName}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					)}
				/>
			</Field>

			<div className="grid gap-4 sm:grid-cols-2">
				<Field data-invalid={!!errors.purchasePrice}>
					<FieldLabel htmlFor="purchase-price">Purchase Price</FieldLabel>
					<Input
						id="purchase-price"
						type="number"
						step="0.01"
						min={0}
						{...register('purchasePrice', { valueAsNumber: true })}
					/>
					<FieldError errors={[errors.purchasePrice]} />
				</Field>

				<Field data-invalid={!!errors.salePrice}>
					<FieldLabel htmlFor="sale-price">Sale Price</FieldLabel>
					<Input
						id="sale-price"
						type="number"
						step="0.01"
						min={0}
						{...register('salePrice', { valueAsNumber: true })}
					/>
					<FieldError errors={[errors.salePrice]} />
				</Field>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				<Field data-invalid={!!errors.stockQty}>
					<FieldLabel htmlFor="stock-qty">Stock Quantity</FieldLabel>
					<Input
						id="stock-qty"
						type="number"
						min={0}
						{...register('stockQty', { valueAsNumber: true })}
					/>
					<FieldError errors={[errors.stockQty]} />
				</Field>

				<Field data-invalid={!!errors.minimumStock}>
					<FieldLabel htmlFor="minimum-stock">Minimum Stock</FieldLabel>
					<Input
						id="minimum-stock"
						type="number"
						min={0}
						{...register('minimumStock', { valueAsNumber: true })}
					/>
					<FieldError errors={[errors.minimumStock]} />
				</Field>
			</div>
		</div>
	);
}
