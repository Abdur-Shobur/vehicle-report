'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
	AlertTriangle,
	Eye,
	MoreHorizontal,
	Pencil,
	Plus,
	Search,
	Trash2,
} from 'lucide-react';
import { formatCurrency, formatNumber } from '@/lib/format';
import type { SparePart } from '@/types';
import { useAppDispatch, useAppSelector, useEntityList } from '@/store/hooks';
import {
	clearWarehouseError,
	deleteSparePart,
	fetchSparePartCategories,
	fetchSpareParts,
	setWarehouseFilters,
} from '@/store/slices/warehouse.slice';
import { SparePartDeleteDialog } from '@/features/warehouse/spare-part-delete-dialog';
import { SparePartStockBadge } from '@/features/warehouse/spare-part-stock-badge';
import { isLowStock } from '@/features/warehouse/warehouse-utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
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
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { TablePagination } from '@/components/shared/table-pagination';

export function SparePartTable() {
	const dispatch = useAppDispatch();
	const router = useRouter();
	const { items, loading, error, pagination, filters, clearError } =
		useEntityList((state) => state.warehouse, clearWarehouseError);
	const categories = useAppSelector(
		(state) => state.warehouse?.categories.data ?? []
	);

	const [search, setSearch] = React.useState(filters.search);
	const [categoryId, setCategoryId] = React.useState(
		filters.categoryId || 'all'
	);
	const [lowStockOnly, setLowStockOnly] = React.useState(
		filters.lowStock === true
	);
	const [deletingPart, setDeletingPart] = React.useState<SparePart | null>(null);

	const loadSpareParts = React.useCallback(
		(page: number, limit: number) => {
			void dispatch(
				fetchSpareParts({
					page,
					limit,
					search: filters.search || undefined,
					categoryId: filters.categoryId || undefined,
					lowStock: filters.lowStock || undefined,
				})
			);
		},
		[dispatch, filters.search, filters.categoryId, filters.lowStock]
	);

	React.useEffect(() => {
		void dispatch(fetchSparePartCategories());
	}, [dispatch]);

	React.useEffect(() => {
		const timer = setTimeout(() => {
			dispatch(
				setWarehouseFilters({
					search,
					categoryId: categoryId === 'all' ? '' : categoryId,
					lowStock: lowStockOnly ? true : undefined,
				})
			);
		}, 300);
		return () => clearTimeout(timer);
	}, [dispatch, search, categoryId, lowStockOnly]);

	React.useEffect(() => {
		loadSpareParts(1, pagination.limit);
	}, [
		filters.search,
		filters.categoryId,
		filters.lowStock,
		pagination.limit,
		loadSpareParts,
	]);

	React.useEffect(() => {
		if (error) {
			toast.error(error);
			clearError();
		}
	}, [error, clearError]);

	const rangeStart =
		pagination.total === 0
			? 0
			: (pagination.page - 1) * pagination.limit + 1;
	const rangeEnd = Math.min(
		pagination.page * pagination.limit,
		pagination.total
	);

	const handleDelete = async (sparePart: SparePart) => {
		const result = await dispatch(deleteSparePart(sparePart._id));
		if (deleteSparePart.fulfilled.match(result)) {
			toast.success('Spare part deleted successfully.');
			setDeletingPart(null);
			loadSpareParts(pagination.page, pagination.limit);
		}
	};

	return (
		<div className="space-y-4">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<div className="flex flex-1 flex-col gap-2 sm:flex-row sm:flex-wrap">
					<div className="relative flex-1 sm:max-w-sm">
						<Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							placeholder="Search by code or description..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="pl-9"
						/>
					</div>
					<Select value={categoryId} onValueChange={setCategoryId}>
						<SelectTrigger className="sm:w-[180px]">
							<SelectValue placeholder="Category" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All categories</SelectItem>
							{categories.map((category) => (
								<SelectItem key={category._id} value={category._id}>
									{category.name}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					<div className="flex items-center gap-2">
						<Checkbox
							id="low-stock"
							checked={lowStockOnly}
							onCheckedChange={(checked) =>
								setLowStockOnly(checked === true)
							}
						/>
						<Label htmlFor="low-stock" className="text-sm font-normal">
							Low stock only
						</Label>
					</div>
				</div>
				<Button asChild>
					<Link href="/warehouse/new">
						<Plus className="mr-2 size-4" />
						Add Spare Part
					</Link>
				</Button>
			</div>

			<div className="rounded-lg border">
				<Table>
					<TableHeader>
						<TableRow animated={false}>
							<TableHead>Code</TableHead>
							<TableHead>Description</TableHead>
							<TableHead>Stock</TableHead>
							<TableHead>Status</TableHead>
							<TableHead>Purchase</TableHead>
							<TableHead>Sale</TableHead>
							<TableHead className="w-[70px] text-right">Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{loading && items.length === 0 ? (
							<TableRow>
								<TableCell colSpan={7} className="h-24 text-center">
									<Spinner className="mx-auto size-6" />
								</TableCell>
							</TableRow>
						) : items.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={7}
									className="h-24 text-center text-muted-foreground"
								>
									No spare parts found.
								</TableCell>
							</TableRow>
						) : (
							items.map((part) => (
								<TableRow key={part._id}>
									<TableCell className="font-mono font-medium">
										<div className="flex items-center gap-2">
											{part.itemCode}
											{isLowStock(part) ? (
												<AlertTriangle className="size-3.5 text-amber-500" />
											) : null}
										</div>
									</TableCell>
									<TableCell className="max-w-[200px] truncate">
										{part.description}
									</TableCell>
									<TableCell>
										{formatNumber(part.stockQty)}
										<span className="text-muted-foreground">
											{' '}
											/ min {formatNumber(part.minimumStock)}
										</span>
									</TableCell>
									<TableCell>
										<SparePartStockBadge sparePart={part} />
									</TableCell>
									<TableCell>{formatCurrency(part.purchasePrice)}</TableCell>
									<TableCell>{formatCurrency(part.salePrice)}</TableCell>
									<TableCell className="text-right">
										<DropdownMenu>
											<DropdownMenuTrigger asChild>
												<Button variant="ghost" size="icon" className="size-8">
													<MoreHorizontal className="size-4" />
													<span className="sr-only">Open menu</span>
												</Button>
											</DropdownMenuTrigger>
											<DropdownMenuContent align="end">
												<DropdownMenuItem
													onClick={() => router.push(`/warehouse/${part._id}`)}
												>
													<Eye className="mr-2 size-4" />
													View
												</DropdownMenuItem>
												<DropdownMenuItem
													onClick={() =>
														router.push(`/warehouse/${part._id}/edit`)
													}
												>
													<Pencil className="mr-2 size-4" />
													Edit
												</DropdownMenuItem>
												<DropdownMenuSeparator />
												<DropdownMenuItem
													className="text-destructive focus:text-destructive"
													onClick={() => setDeletingPart(part)}
												>
													<Trash2 className="mr-2 size-4" />
													Delete
												</DropdownMenuItem>
											</DropdownMenuContent>
										</DropdownMenu>
									</TableCell>
								</TableRow>
							))
						)}
					</TableBody>
				</Table>
				<TablePagination
					page={pagination.page}
					pageSize={pagination.limit}
					totalPages={pagination.totalPages}
					totalItems={pagination.total}
					rangeStart={rangeStart}
					rangeEnd={rangeEnd}
					onPageChange={(page) => loadSpareParts(page, pagination.limit)}
					onPageSizeChange={(limit) => loadSpareParts(1, limit)}
				/>
			</div>

			<SparePartDeleteDialog
				sparePart={deletingPart}
				open={Boolean(deletingPart)}
				onOpenChange={(open) => {
					if (!open) setDeletingPart(null);
				}}
				onConfirm={handleDelete}
			/>
		</div>
	);
}
