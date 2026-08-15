import { WorkOrderDetailContent } from '@/features/work-orders/work-order-detail-content';

interface WorkOrderDetailPageProps {
	params: Promise<{ id: string }>;
}

export default async function WorkOrderDetailPage({
	params,
}: WorkOrderDetailPageProps) {
	const { id } = await params;
	return <WorkOrderDetailContent workOrderId={id} />;
}
