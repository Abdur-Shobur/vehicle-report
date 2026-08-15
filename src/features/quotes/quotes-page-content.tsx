'use client';

import { PageHeader } from '@/components/shared/page-header';
import { QuoteTable } from '@/features/quotes/quote-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEntityList } from '@/store/hooks';
import { clearQuoteError } from '@/store/slices/quote.slice';
import { FileText, Send } from 'lucide-react';
import type { QuoteStatus } from '@/types';

export function QuotesPageContent() {
	const { pagination, items } = useEntityList(
		(state) => state.quote,
		clearQuoteError
	);
	const pendingCount = items.filter((q) =>
		(['DRAFT', 'SENT'] as QuoteStatus[]).includes(q.status)
	).length;

	return (
		<div className="flex min-w-0 flex-col gap-6">
			<PageHeader
				title="Quotes"
				description="Create, send, and manage customer quotes and revisions."
			/>

			<div className="grid gap-4 sm:grid-cols-2">
				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
							<FileText className="size-4" />
							Total Quotes
						</CardTitle>
					</CardHeader>
					<CardContent className="text-2xl font-bold">
						{pagination.total}
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="pb-2">
						<CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
							<Send className="size-4" />
							Pending on Page
						</CardTitle>
					</CardHeader>
					<CardContent className="text-2xl font-bold">{pendingCount}</CardContent>
				</Card>
			</div>

			<QuoteTable />
		</div>
	);
}
