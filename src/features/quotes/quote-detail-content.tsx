'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
	CheckCircle2,
	FileText,
	Pencil,
	Send,
	XCircle,
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/format';
import type { Customer } from '@/types';
import { apiClient } from '@/utils/api-client';
import { PageHeader } from '@/components/shared/page-header';
import { QuoteDeleteDialog } from '@/features/quotes/quote-delete-dialog';
import { QuoteStatusBadge } from '@/features/quotes/quote-status-badge';
import {
	quoteItemTypeLabels,
	type QuoteWithItems,
} from '@/features/quotes/quote-utils';
import { useAppDispatch, useEntityDetail, useEntityMutation } from '@/store/hooks';
import {
	approveQuote,
	clearQuoteDetailError,
	clearQuoteMutationError,
	deleteQuote,
	fetchQuoteById,
	markQuoteSent,
	rejectQuote,
} from '@/store/slices/quote.slice';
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

interface QuoteDetailContentProps {
	quoteId: string;
}

export function QuoteDetailContent({ quoteId }: QuoteDetailContentProps) {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const {
		selected,
		loading,
		error: detailError,
		clearError: clearDetailError,
	} = useEntityDetail((state) => state.quote, clearQuoteDetailError);
	const {
		loading: actionLoading,
		error: mutationError,
		clearError: clearMutationError,
	} = useEntityMutation((state) => state.quote, clearQuoteMutationError);
	const quote = selected as QuoteWithItems | null;
	const [customer, setCustomer] = React.useState<Customer | null>(null);
	const [deleteOpen, setDeleteOpen] = React.useState(false);

	React.useEffect(() => {
		void dispatch(fetchQuoteById(quoteId));
	}, [dispatch, quoteId]);

	React.useEffect(() => {
		const error = detailError ?? mutationError;
		if (error) {
			toast.error(error);
			if (detailError) clearDetailError();
			if (mutationError) clearMutationError();
		}
	}, [detailError, mutationError, clearDetailError, clearMutationError]);

	React.useEffect(() => {
		if (!quote?.customerId) return;
		const customerId = quote.customerId;
		async function loadCustomer() {
			const response = await apiClient<Customer>(
				`/api/customers/${customerId}`
			);
			if (response.success) setCustomer(response.data);
		}
		void loadCustomer();
	}, [quote?.customerId]);

	const handleMarkSent = async () => {
		const result = await dispatch(markQuoteSent(quote!._id));
		if (markQuoteSent.fulfilled.match(result)) {
			toast.success('Quote marked as sent.');
			void dispatch(fetchQuoteById(quoteId));
		}
	};

	const handleApprove = async () => {
		const result = await dispatch(approveQuote(quote!._id));
		if (approveQuote.fulfilled.match(result)) {
			toast.success('Quote approved.');
			void dispatch(fetchQuoteById(quoteId));
		}
	};

	const handleReject = async () => {
		const result = await dispatch(rejectQuote({ id: quote!._id }));
		if (rejectQuote.fulfilled.match(result)) {
			toast.success('Quote rejected.');
			void dispatch(fetchQuoteById(quoteId));
		}
	};

	const handleDelete = async () => {
		if (!quote) return;
		const result = await dispatch(deleteQuote(quote._id));
		if (deleteQuote.fulfilled.match(result)) {
			toast.success('Quote deleted successfully.');
			router.push('/quotes');
		}
	};

	if (loading && !quote) {
		return (
			<div className="flex justify-center py-20">
				<Spinner className="size-8" />
			</div>
		);
	}

	if (!quote) {
		return (
			<Empty className="py-16">
				<EmptyHeader>
					<EmptyMedia variant="icon">
						<FileText />
					</EmptyMedia>
					<EmptyTitle>Quote not found</EmptyTitle>
					<EmptyDescription>
						This quote may have been deleted or the link is invalid.
					</EmptyDescription>
				</EmptyHeader>
				<Button asChild className="mt-4">
					<Link href="/quotes">Back to quotes</Link>
				</Button>
			</Empty>
		);
	}

	const canEdit = quote.status === 'DRAFT' || quote.status === 'SENT';

	return (
		<div className="flex min-w-0 flex-col gap-6">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
				<div className="space-y-2">
					<PageHeader
						title={`Quote ${quote.quoteNumber}`}
						description={`Revision ${quote.revisionNumber}`}
					/>
					<QuoteStatusBadge status={quote.status} />
				</div>
				<div className="flex flex-wrap gap-2">
					{quote.status === 'DRAFT' && (
						<Button
							variant="outline"
							disabled={actionLoading}
							onClick={handleMarkSent}
						>
							<Send className="mr-2 size-4" />
							Mark as Sent
						</Button>
					)}
					{(quote.status === 'DRAFT' || quote.status === 'SENT') && (
						<>
							<Button
								variant="outline"
								disabled={actionLoading}
								onClick={handleApprove}
							>
								<CheckCircle2 className="mr-2 size-4" />
								Approve
							</Button>
							<Button
								variant="outline"
								disabled={actionLoading}
								onClick={handleReject}
							>
								<XCircle className="mr-2 size-4" />
								Reject
							</Button>
						</>
					)}
					{canEdit && (
						<Button variant="outline" asChild>
							<Link href={`/quotes/${quoteId}/edit`}>
								<Pencil className="mr-2 size-4" />
								Edit
							</Link>
						</Button>
					)}
					<Button variant="destructive" onClick={() => setDeleteOpen(true)}>
						Delete
					</Button>
				</div>
			</div>

			<div className="grid gap-6 lg:grid-cols-3">
				<div className="space-y-6 lg:col-span-2">
					<Card>
						<CardHeader>
							<CardTitle className="text-base">Line Items</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="rounded-lg border">
								<Table>
									<TableHeader>
										<TableRow animated={false}>
											<TableHead>Type</TableHead>
											<TableHead>Description</TableHead>
											<TableHead>Qty</TableHead>
											<TableHead>Unit</TableHead>
											<TableHead className="text-right">Total</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{(quote.items ?? []).length === 0 ? (
											<TableRow>
												<TableCell
													colSpan={5}
													className="h-20 text-center text-muted-foreground"
												>
													No line items.
												</TableCell>
											</TableRow>
										) : (
											quote.items?.map((item) => (
												<TableRow key={item._id}>
													<TableCell>
														{quoteItemTypeLabels[item.itemType]}
													</TableCell>
													<TableCell>
														<div>{item.description}</div>
														{item.itemCode ? (
															<div className="text-xs text-muted-foreground">
																{item.itemCode}
															</div>
														) : null}
													</TableCell>
													<TableCell>{item.quantity}</TableCell>
													<TableCell>
														{formatCurrency(item.unitPrice)}
													</TableCell>
													<TableCell className="text-right font-medium">
														{formatCurrency(item.totalPrice)}
													</TableCell>
												</TableRow>
											))
										)}
									</TableBody>
								</Table>
							</div>
						</CardContent>
					</Card>

					{quote.notes ? (
						<Card>
							<CardHeader>
								<CardTitle className="text-base">Notes</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="whitespace-pre-wrap text-sm text-muted-foreground">
									{quote.notes}
								</p>
							</CardContent>
						</Card>
					) : null}
				</div>

				<div className="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle className="text-base">Summary</CardTitle>
						</CardHeader>
						<CardContent className="space-y-3 text-sm">
							<div className="flex justify-between">
								<span className="text-muted-foreground">Subtotal</span>
								<span>{formatCurrency(quote.subtotal)}</span>
							</div>
							<div className="flex justify-between">
								<span className="text-muted-foreground">Tax</span>
								<span>{formatCurrency(quote.taxAmount)}</span>
							</div>
							<div className="flex justify-between border-t pt-2 text-base font-semibold">
								<span>Total</span>
								<span>{formatCurrency(quote.totalAmount)}</span>
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle className="text-base">Customer</CardTitle>
						</CardHeader>
						<CardContent className="space-y-2 text-sm">
							<p className="font-medium">
								{customer?.companyName ?? 'Loading...'}
							</p>
							{customer ? (
								<Button variant="link" className="h-auto p-0" asChild>
									<Link href={`/customers/${customer._id}`}>View customer</Link>
								</Button>
							) : null}
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle className="text-base">Record Info</CardTitle>
						</CardHeader>
						<CardContent className="space-y-3 text-sm">
							<div className="flex justify-between gap-4">
								<span className="text-muted-foreground">Created</span>
								<span>{formatDate(String(quote.createdAt))}</span>
							</div>
							<div className="flex justify-between gap-4">
								<span className="text-muted-foreground">Updated</span>
								<span>{formatDate(String(quote.updatedAt))}</span>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>

			<QuoteDeleteDialog
				quote={quote}
				open={deleteOpen}
				onOpenChange={setDeleteOpen}
				onConfirm={handleDelete}
			/>
		</div>
	);
}
