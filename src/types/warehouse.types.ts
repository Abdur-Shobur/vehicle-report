import type { AuditFields, ID, Timestamp } from './common.types';

export type SparePart = {
	_id: ID;
	itemCode: string;
	description: string;
	categoryId?: ID;
	supplierId?: ID;
	photo?: string;
	purchasePrice: number;
	salePrice: number;
	stockQty: number;
	minimumStock: number;
} & Timestamp &
	AuditFields;

export type SparePartCategory = {
	_id: ID;
	name: string;
	description?: string;
} & Timestamp &
	AuditFields;

export type SparePartPriceHistory = {
	_id: ID;
	sparePartId: ID;
	supplierId?: ID;
	oldPrice: number;
	newPrice: number;
	updatedAt: Date;
};
