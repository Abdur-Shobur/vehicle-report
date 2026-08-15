import { WorkOrderFormPage } from '@/features/work-orders/work-order-form-page';

interface EditWorkOrderPageProps {
	params: Promise<{ id: string }>;
}

export default async function EditWorkOrderPage({
	params,
}: EditWorkOrderPageProps) {
	const { id } = await params;
	return <WorkOrderFormPage mode="edit" workOrderId={id} />;
}
