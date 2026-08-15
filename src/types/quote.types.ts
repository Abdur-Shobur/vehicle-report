import type { AuditFields, ID, Timestamp } from './common.types';

export type QuoteStatus = 'DRAFT' | 'SENT' | 'APPROVED' | 'REJECTED';

export type QuoteItemType = 'SPARE_PART' | 'MATERIAL' | 'LABOR' | 'SERVICE';

export type Quote = {
	_id: ID;
	quoteNumber: string;
	revisionNumber: string;
	customerId: ID;
	vehicleId?: ID;
	status: QuoteStatus;
	subtotal: number;
	taxAmount: number;
	totalAmount: number;
	notes?: string;
} & Timestamp &
	AuditFields;

export type QuoteItem = {
	_id: ID;
	quoteId: ID;
	itemType: QuoteItemType;
	itemCode?: string;
	description: string;
	quantity: number;
	unitPrice: number;
	totalPrice: number;
};
