import type { AuditFields, ID, Timestamp } from './common.types';

export type Vehicle = {
	_id: ID;
	customerId: ID;
	plateNumber: string;
	chassisNumber: string;
	brand?: string;
	model?: string;
	year?: number;
	color?: string;
	notes?: string;
} & Timestamp &
	AuditFields;
