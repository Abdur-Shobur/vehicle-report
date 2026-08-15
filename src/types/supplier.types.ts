import type { AuditFields, ID, Timestamp } from './common.types';

export type Supplier = {
	_id: ID;
	companyName: string;
	contactPerson?: string;
	phone?: string;
	email?: string;
	address?: string;
	notes?: string;
} & Timestamp &
	AuditFields;
