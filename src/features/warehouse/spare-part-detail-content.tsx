'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Package, Pencil, PackagePlus } from 'lucide-react';
import { formatCurrency, formatDate, formatNumber } from '@/lib/format';
import type {
	SparePart,
	SparePartCategory,
	SparePartPriceHistory,
	Supplier,
} from '@/types';
import { apiClient } from '@/utils/api-client';
import { PageHeader } from '@/components/shared/page-header';
import { SparePartDeleteDialog } from '@/features/warehouse/spare-part-delete-dialog';
import { SparePartStockBadge } from '@/features/warehouse/spare-part-stock-badge';
import { SparePartStockDialog } from '@/features/warehouse/spare-part-stock-dialog';
import { SparePartTimeline } from '@/features/warehouse/spare-part-timeline';
import { calculateMargin } from '@/features/warehouse/warehouse-utils';
import { useAppDispatch, useAppSelector, useEntityDetail } from '@/store/hooks';
import {
	clearWarehouseDetailError,
	deleteSparePart,
	fetchSparePartById,
	fetchSparePartCategories,
} from '@/store/slices/warehouse.slice';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from '@/components/ui/empty';

interface SparePartDetailContentProps {
	sparePartId: string;
}

export function SparePartDetailContent({
	sparePartId,
}: SparePartDetailContentProps) {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const {
		selected,
		loading,
		error,
		clearError,
	} = useEntityDetail((state) => state.warehouse, clearWarehouseDetailError);
	const categories = useAppSelector(
		(state) => state.warehouse?.categories.data ?? []
	);
	const sparePart = selected as SparePart | null;
	const [supplier, setSupplier] = React.useState<Supplier | null>(null);
	const [priceHistory, setPriceHistory] = React.useState<
		SparePartPriceHistory[]
	>([]);
	const [historyLoading, setHistoryLoading] = React.useState(true);
	const [deleteOpen, setDeleteOpen] = React.useState(false);
	const [stockOpen, setStockOpen] = React.useState(false);

	const refresh = React.useCallback(() => {
		void dispatch(fetchSparePartById(sparePartId));
	}, [dispatch, sparePartId]);

	React.useEffect(() => {
		refresh();
		void dispatch(fetchSparePartCategories());
	}, [refresh, dispatch]);

	React.useEffect(() => {
		if (error) {
			toast.error(error);
			clearError();
		}
	}, [error, clearError]);

	React.useEffect(() => {
		if (!sparePart?.supplierId) return;
		const supplierId = sparePart.supplierId;
		async function loadSupplier() {
			const response = await apiClient<Supplier>(`/api/suppliers/${supplierId}`);
			if (response.success) setSupplier(response.data);
		}
		void loadSupplier();
	}, [sparePart?.supplierId]);

	React.useEffect(() => {
		let cancelled = false;
		async function loadHistory() {
			setHistoryLoading(true);
			const response = await apiClient<SparePartPriceHistory[]>(
				`/api/spare-parts/${sparePartId}/price-history`
			);
			if (!cancelled && response.success) {
				setPriceHistory(response.data);
			}
			if (!cancelled) setHistoryLoading(false);
		}
		void loadHistory();
		return () => {
			cancelled = true;
		};
	}, [sparePartId, sparePart?.purchasePrice]);

	const handleDelete = async () => {
		if (!sparePart) return;
		const result = await dispatch(deleteSparePart(sparePart._id));
		if (deleteSparePart.fulfilled.match(result)) {
			toast.success('Spare part deleted successfully.');
			router.push('/warehouse');
		}
	};

	if (loading && !sparePart) {
		return (
			<div className="flex justify-center py-20">
				<Spinner className="size-8" />
			</div>
		);
	}

	if (!sparePart) {
		return (
			<Empty className="py-16">
				<EmptyHeader>
					<EmptyMedia variant="icon">
						<Package />
					</EmptyMedia>
					<EmptyTitle>Spare part not found</EmptyTitle>
					<EmptyDescription>
						This part may have been deleted or the link is invalid.
					</EmptyDescription>
				</EmptyHeader>
				<Button asChild className="mt-4">
					<Link href="/warehouse">Back to warehouse</Link>
				</Button>
			</Empty>
		);
	}

	const category = categories.find((c) => c._id === sparePart.categoryId) as
		| SparePartCategory
		| undefined;
	const margin = calculateMargin(sparePart.purchasePrice, sparePart.salePrice);

	return (
		<div className="flex min-w-0 flex-col gap-6">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
				<div className="space-y-2">
					<PageHeader
						title={sparePart.itemCode}
						description={sparePart.description}
					/>
					<SparePartStockBadge sparePart={sparePart} />
				</div>
				<div className="flex flex-wrap gap-2">
					<Button variant="outline" onClick={() => setStockOpen(true)}>
						<PackagePlus className="mr-2 size-4" />
						Adjust Stock
					</Button>
					<Button variant="outline" asChild>
						<Link href={`/warehouse/${sparePartId}/edit`}>
							<Pencil className="mr-2 size-4" />
							Edit
						</Link>
					</Button>
					<Button variant="destructive" onClick={() => setDeleteOpen(true)}>
						Delete
					</Button>
				</div>
			</div>

			<div className="grid gap-6 lg:grid-cols-3">
				<div className="space-y-6 lg:col-span-2">
					<Card>
						<CardHeader>
							<CardTitle className="text-base">Inventory</CardTitle>
						</CardHeader>
						<CardContent className="grid gap-4 sm:grid-cols-3">
							<div>
								<p className="text-sm text-muted-foreground">Current Stock</p>
								<p className="text-2xl font-bold">
									{formatNumber(sparePart.stockQty)}
								</p>
							</div>
							<div>
								<p className="text-sm text-muted-foreground">Minimum Stock</p>
								<p className="text-2xl font-bold">
									{formatNumber(sparePart.minimumStock)}
								</p>
							</div>
							<div>
								<p className="text-sm text-muted-foreground">Reorder Alert</p>
								<p className="text-2xl font-bold">
									{sparePart.stockQty <= sparePart.minimumStock
										? 'Yes'
										: 'No'}
								</p>
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle className="text-base">Price History</CardTitle>
						</CardHeader>
						<CardContent>
							{historyLoading ? (
								<div className="flex justify-center py-8">
									<Spinner className="size-6" />
								</div>
							) : (
								<div className="rounded-lg border">
									<Table>
										<TableHeader>
											<TableRow animated={false}>
												<TableHead>Date</TableHead>
												<TableHead>Old Price</TableHead>
												<TableHead>New Price</TableHead>
												<TableHead className="text-right">Change</TableHead>
											</TableRow>
										</TableHeader>
										<TableBody>
											{priceHistory.length === 0 ? (
												<TableRow>
													<TableCell
														colSpan={4}
														className="h-20 text-center text-muted-foreground"
													>
														No price changes recorded.
													</TableCell>
												</TableRow>
											) : (
												priceHistory.map((entry) => {
													const change = entry.newPrice - entry.oldPrice;
													return (
														<TableRow key={entry._id}>
															<TableCell>
																{formatDate(String(entry.updatedAt))}
															</TableCell>
															<TableCell>
																{formatCurrency(entry.oldPrice)}
															</TableCell>
															<TableCell>
																{formatCurrency(entry.newPrice)}
															</TableCell>
															<TableCell
																className={`text-right font-medium ${
																	change >= 0
																		? 'text-green-600'
																		: 'text-red-600'
																}`}
															>
																{change >= 0 ? '+' : ''}
																{formatCurrency(change)}
															</TableCell>
														</TableRow>
													);
												})
											)}
										</TableBody>
									</Table>
								</div>
							)}
						</CardContent>
					</Card>

					<SparePartTimeline sparePartId={sparePartId} />
				</div>

				<div className="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle className="text-base">Pricing</CardTitle>
						</CardHeader>
						<CardContent className="space-y-3 text-sm">
							<div className="flex justify-between">
								<span className="text-muted-foreground">Purchase</span>
								<span>{formatCurrency(sparePart.purchasePrice)}</span>
							</div>
							<div className="flex justify-between">
								<span className="text-muted-foreground">Sale</span>
								<span>{formatCurrency(sparePart.salePrice)}</span>
							</div>
							<div className="flex justify-between border-t pt-2 font-medium">
								<span>Margin</span>
								<span>{margin.toFixed(1)}%</span>
							</div>
						</CardContent>
					</Card>

					{category ? (
						<Card>
							<CardHeader>
								<CardTitle className="text-base">Category</CardTitle>
							</CardHeader>
							<CardContent className="text-sm">
								<p className="font-medium">{category.name}</p>
								{category.description ? (
									<p className="mt-1 text-muted-foreground">
										{category.description}
									</p>
								) : null}
							</CardContent>
						</Card>
					) : null}

					{supplier ? (
						<Card>
							<CardHeader>
								<CardTitle className="text-base">Supplier</CardTitle>
							</CardHeader>
							<CardContent className="space-y-2 text-sm">
								<p className="font-medium">{supplier.companyName}</p>
								{supplier.contactPerson ? (
									<p className="text-muted-foreground">
										{supplier.contactPerson}
									</p>
								) : null}
							</CardContent>
						</Card>
					) : null}

					<Card>
						<CardHeader>
							<CardTitle className="text-base">Record Info</CardTitle>
						</CardHeader>
						<CardContent className="space-y-3 text-sm">
							<div className="flex justify-between gap-4">
								<span className="text-muted-foreground">Created</span>
								<span>{formatDate(String(sparePart.createdAt))}</span>
							</div>
							<div className="flex justify-between gap-4">
								<span className="text-muted-foreground">Updated</span>
								<span>{formatDate(String(sparePart.updatedAt))}</span>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>

			<SparePartStockDialog
				sparePart={sparePart}
				open={stockOpen}
				onOpenChange={setStockOpen}
				onAdjusted={refresh}
			/>

			<SparePartDeleteDialog
				sparePart={sparePart}
				open={deleteOpen}
				onOpenChange={setDeleteOpen}
				onConfirm={handleDelete}
			/>
		</div>
	);
}
