import { QuoteDetailContent } from '@/features/quotes/quote-detail-content';

type PageProps = {
	params: Promise<{ id: string }>;
};

export default async function QuoteDetailPage({ params }: PageProps) {
	const { id } = await params;
	return <QuoteDetailContent quoteId={id} />;
}
