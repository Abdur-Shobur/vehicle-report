import type { CreateSparePartInput } from '@/schemas/warehouse.schema';
import type { SparePart } from '@/types';

export const defaultSparePartFormValues: CreateSparePartInput = {
	itemCode: '',
	description: '',
	categoryId: undefined,
	supplierId: undefined,
	purchasePrice: 0,
	salePrice: 0,
	stockQty: 0,
	minimumStock: 0,
};

export function isLowStock(sparePart: Pick<SparePart, 'stockQty' | 'minimumStock'>) {
	return sparePart.stockQty <= sparePart.minimumStock;
}

export function stockStatusLabel(
	sparePart: Pick<SparePart, 'stockQty' | 'minimumStock'>
) {
	return isLowStock(sparePart) ? 'Low stock' : 'In stock';
}

export const stockStatusStyles = {
	low: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
	ok: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
} as const;

export function calculateMargin(purchasePrice: number, salePrice: number) {
	if (salePrice <= 0) return 0;
	return ((salePrice - purchasePrice) / salePrice) * 100;
}
