import { SparePartDetailContent } from '@/features/warehouse/spare-part-detail-content';

interface SparePartDetailPageProps {
	params: Promise<{ id: string }>;
}

export default async function SparePartDetailPage({
	params,
}: SparePartDetailPageProps) {
	const { id } = await params;
	return <SparePartDetailContent sparePartId={id} />;
}
