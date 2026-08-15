import type { AuditFields, ID, Timestamp } from './common.types';

export type InsuranceStatus =
	| 'OPEN'
	| 'UNDER_REVIEW'
	| 'APPROVED'
	| 'REJECTED'
	| 'CLOSED';

export type InsuranceClaim = {
	_id: ID;
	claimNumber: string;
	insuranceCompany: string;
	adjusterName?: string;
	customerId: ID;
	vehicleId?: ID;
	workOrderId?: ID;
	status: InsuranceStatus;
	notes?: string;
} & Timestamp &
	AuditFields;
