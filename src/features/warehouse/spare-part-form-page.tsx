'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import {
	createSparePartSchema,
	updateSparePartSchema,
	type CreateSparePartInput,
} from '@/schemas/warehouse.schema';
import { defaultSparePartFormValues } from '@/features/warehouse/warehouse-utils';
import { SparePartFormFields } from '@/features/warehouse/spare-part-form-fields';
import { PageHeader } from '@/components/shared/page-header';
import { useAppDispatch, useEntityDetail } from '@/store/hooks';
import {
	clearWarehouseDetailError,
	createSparePart,
	fetchSparePartById,
	updateSparePart,
} from '@/store/slices/warehouse.slice';
import type { SparePart } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';

interface SparePartFormPageProps {
	mode: 'create' | 'edit';
	sparePartId?: string;
}

export function SparePartFormPage({ mode, sparePartId }: SparePartFormPageProps) {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const { selected, loading } = useEntityDetail(
		(state) => state.warehouse,
		clearWarehouseDetailError
	);
	const isEdit = mode === 'edit';
	const sparePart = selected as SparePart | null;

	const form = useForm<CreateSparePartInput>({
		resolver: zodResolver(
			isEdit ? updateSparePartSchema.omit({ id: true }) : createSparePartSchema
		),
		defaultValues: defaultSparePartFormValues,
	});

	React.useEffect(() => {
		if (isEdit && sparePartId) {
			void dispatch(fetchSparePartById(sparePartId));
		}
	}, [dispatch, isEdit, sparePartId]);

	React.useEffect(() => {
		if (isEdit && sparePart && sparePart._id === sparePartId) {
			form.reset({
				itemCode: sparePart.itemCode,
				description: sparePart.description,
				categoryId: sparePart.categoryId,
				supplierId: sparePart.supplierId,
				purchasePrice: sparePart.purchasePrice,
				salePrice: sparePart.salePrice,
				stockQty: sparePart.stockQty,
				minimumStock: sparePart.minimumStock,
			});
		}
	}, [isEdit, sparePart, sparePartId, form]);

	const onSubmit = form.handleSubmit(async (data) => {
		if (isEdit && sparePartId) {
			const result = await dispatch(updateSparePart({ ...data, id: sparePartId }));
			if (updateSparePart.fulfilled.match(result)) {
				toast.success('Spare part updated successfully.');
				router.push(`/warehouse/${sparePartId}`);
			} else {
				toast.error('Failed to update spare part.');
			}
			return;
		}

		const result = await dispatch(createSparePart(data));
		if (createSparePart.fulfilled.match(result)) {
			toast.success('Spare part created successfully.');
			router.push(`/warehouse/${result.payload._id}`);
		} else {
			toast.error('Failed to create spare part.');
		}
	});

	if (isEdit && loading && !sparePart) {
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
							isEdit && sparePartId
								? `/warehouse/${sparePartId}`
								: '/warehouse'
						}
					>
						<ArrowLeft className="size-4" />
					</Link>
				</Button>
				<PageHeader
					title={isEdit ? 'Edit Spare Part' : 'Add Spare Part'}
					description={
						isEdit
							? 'Update part details, pricing, and stock thresholds.'
							: 'Register a new spare part in the warehouse inventory.'
					}
				/>
			</div>

			<Card>
				<CardContent className="pt-6">
					<form onSubmit={onSubmit} className="space-y-6">
						<SparePartFormFields form={form} />
						<div className="flex justify-end gap-2">
							<Button type="button" variant="outline" asChild>
								<Link
									href={
										isEdit && sparePartId
											? `/warehouse/${sparePartId}`
											: '/warehouse'
									}
								>
									Cancel
								</Link>
							</Button>
							<Button type="submit" disabled={form.formState.isSubmitting}>
								{isEdit ? 'Save Changes' : 'Create Part'}
							</Button>
						</div>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
