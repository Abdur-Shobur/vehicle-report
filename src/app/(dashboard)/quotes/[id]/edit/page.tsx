import { QuoteFormPage } from '@/features/quotes/quote-form-page';

type PageProps = {
	params: Promise<{ id: string }>;
};

export default async function EditQuotePage({ params }: PageProps) {
	const { id } = await params;
	return <QuoteFormPage mode="edit" quoteId={id} />;
}
