import { CustomerFormPage } from '@/features/customers/customer-form-page';

type PageProps = {
	params: Promise<{ id: string }>;
};

export default async function EditCustomerPage({ params }: PageProps) {
	const { id } = await params;
	return <CustomerFormPage mode="edit" customerId={id} />;
}
