'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
	Eye,
	MoreHorizontal,
	Pencil,
	Plus,
	Search,
	Trash2,
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/format';
import type { Quote, QuoteStatus } from '@/types';
import { useAppDispatch, useEntityList } from '@/store/hooks';
import {
	clearQuoteError,
	deleteQuote,
	fetchQuotes,
	setQuoteFilters,
} from '@/store/slices/quote.slice';
import { QuoteDeleteDialog } from '@/features/quotes/quote-delete-dialog';
import { QuoteStatusBadge } from '@/features/quotes/quote-status-badge';
import { quoteStatusOptions } from '@/features/quotes/quote-utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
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

export function QuoteTable() {
	const dispatch = useAppDispatch();
	const router = useRouter();
	const { items, loading, error, pagination, filters, clearError } =
		useEntityList((state) => state.quote, clearQuoteError);

	const [search, setSearch] = React.useState(filters.search);
	const [status, setStatus] = React.useState(filters.status || 'all');
	const [deletingQuote, setDeletingQuote] = React.useState<Quote | null>(null);

	const loadQuotes = React.useCallback(
		(page: number, limit: number) => {
			void dispatch(
				fetchQuotes({
					page,
					limit,
					search: filters.search || undefined,
					status: filters.status || undefined,
				})
			);
		},
		[dispatch, filters.search, filters.status]
	);

	React.useEffect(() => {
		const timer = setTimeout(() => {
			dispatch(
				setQuoteFilters({
					search,
					status: status === 'all' ? '' : (status as QuoteStatus),
				})
			);
		}, 300);
		return () => clearTimeout(timer);
	}, [dispatch, search, status]);

	React.useEffect(() => {
		loadQuotes(1, pagination.limit);
	}, [filters.search, filters.status, pagination.limit, loadQuotes]);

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

	const handleDelete = async (quote: Quote) => {
		const result = await dispatch(deleteQuote(quote._id));
		if (deleteQuote.fulfilled.match(result)) {
			toast.success('Quote deleted successfully.');
			setDeletingQuote(null);
			loadQuotes(pagination.page, pagination.limit);
		}
	};

	return (
		<div className="space-y-4">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<div className="flex flex-1 flex-col gap-2 sm:flex-row">
					<div className="relative flex-1 sm:max-w-sm">
						<Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							placeholder="Search quotes..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="pl-9"
						/>
					</div>
					<Select value={status} onValueChange={setStatus}>
						<SelectTrigger className="sm:w-[160px]">
							<SelectValue placeholder="Status" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All statuses</SelectItem>
							{quoteStatusOptions.map((option) => (
								<SelectItem key={option.value} value={option.value}>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
				<Button asChild>
					<Link href="/quotes/new">
						<Plus className="mr-2 size-4" />
						Create Quote
					</Link>
				</Button>
			</div>

			<div className="rounded-lg border">
				<Table>
					<TableHeader>
						<TableRow animated={false}>
							<TableHead>Quote #</TableHead>
							<TableHead>Revision</TableHead>
							<TableHead>Status</TableHead>
							<TableHead>Total</TableHead>
							<TableHead>Created</TableHead>
							<TableHead className="w-[70px] text-right">Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{loading && items.length === 0 ? (
							<TableRow>
								<TableCell colSpan={6} className="h-24 text-center">
									<Spinner className="mx-auto size-6" />
								</TableCell>
							</TableRow>
						) : items.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={6}
									className="h-24 text-center text-muted-foreground"
								>
									No quotes found.
								</TableCell>
							</TableRow>
						) : (
							items.map((quote) => (
								<TableRow key={quote._id}>
									<TableCell className="font-mono font-medium">
										{quote.quoteNumber}
									</TableCell>
									<TableCell>{quote.revisionNumber}</TableCell>
									<TableCell>
										<QuoteStatusBadge status={quote.status} />
									</TableCell>
									<TableCell>{formatCurrency(quote.totalAmount)}</TableCell>
									<TableCell className="text-muted-foreground">
										{formatDate(String(quote.createdAt))}
									</TableCell>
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
													onClick={() => router.push(`/quotes/${quote._id}`)}
												>
													<Eye className="mr-2 size-4" />
													View
												</DropdownMenuItem>
												<DropdownMenuItem
													onClick={() =>
														router.push(`/quotes/${quote._id}/edit`)
													}
												>
													<Pencil className="mr-2 size-4" />
													Edit
												</DropdownMenuItem>
												<DropdownMenuSeparator />
												<DropdownMenuItem
													className="text-destructive focus:text-destructive"
													onClick={() => setDeletingQuote(quote)}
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
					onPageChange={(page) => loadQuotes(page, pagination.limit)}
					onPageSizeChange={(limit) => loadQuotes(1, limit)}
				/>
			</div>

			<QuoteDeleteDialog
				quote={deletingQuote}
				open={Boolean(deletingQuote)}
				onOpenChange={(open) => {
					if (!open) setDeletingQuote(null);
				}}
				onConfirm={handleDelete}
			/>
		</div>
	);
}
