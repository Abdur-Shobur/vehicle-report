import { CustomerDetailContent } from '@/features/customers/customer-detail-content';

type PageProps = {
	params: Promise<{ id: string }>;
};

export default async function CustomerDetailPage({ params }: PageProps) {
	const { id } = await params;
	return <CustomerDetailContent customerId={id} />;
}
