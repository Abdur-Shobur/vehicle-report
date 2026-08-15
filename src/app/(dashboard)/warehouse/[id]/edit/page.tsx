import { SparePartFormPage } from '@/features/warehouse/spare-part-form-page';

interface EditSparePartPageProps {
	params: Promise<{ id: string }>;
}

export default async function EditSparePartPage({
	params,
}: EditSparePartPageProps) {
	const { id } = await params;
	return <SparePartFormPage mode="edit" sparePartId={id} />;
}
