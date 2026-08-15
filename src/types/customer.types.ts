import type { AuditFields, ID, Timestamp } from './common.types';

export type Customer = {
	_id: ID;
	customerCode: string;
	companyName: string;
	contactPerson?: string;
	phone: string;
	email?: string;
	address?: string;
	city?: string;
	notes?: string;
} & Timestamp &
	AuditFields;
