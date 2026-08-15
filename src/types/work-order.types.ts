import type { AuditFields, ID, Timestamp } from './common.types';

export type WorkType = 'REPAIR' | 'OUTFITTING' | 'INSPECTION' | 'INSURANCE';

export type WorkOrderStatus =
	| 'OPEN'
	| 'IN_PROGRESS'
	| 'AWAITING_MATERIAL'
	| 'COMPLETED'
	| 'CLOSED';

export type WorkOrder = {
	_id: ID;
	workOrderNumber: string;
	customerId: ID;
	vehicleId?: ID;
	quoteId?: ID;
	responsibleUserId?: ID;
	workType: WorkType;
	status: WorkOrderStatus;
	openDate: Date;
	closeDate?: Date;
	notes?: string;
} & Timestamp &
	AuditFields;

export type WorkOrderMaterial = {
	_id: ID;
	workOrderId: ID;
	sparePartId: ID;
	supplierId?: ID;
	quantity: number;
	purchasePrice: number;
	salePrice: number;
};

export type LaborEntry = {
	_id: ID;
	workOrderId: ID;
	employeeId: ID;
	workDate: Date;
	hours: number;
	activity: string;
	notes?: string;
} & Timestamp &
	AuditFields;
