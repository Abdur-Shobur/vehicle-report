import { QUOTE_ITEM_TYPES, QUOTE_STATUSES } from '@/constants';
import type { CreateQuoteInput, CreateQuoteItemInput } from '@/schemas/quote.schema';
import type { Quote, QuoteItem, QuoteItemType, QuoteStatus } from '@/types';

export type QuoteWithItems = Quote & { items?: QuoteItem[] };

export const quoteStatusLabels: Record<QuoteStatus, string> = {
	DRAFT: 'Draft',
	SENT: 'Sent',
	APPROVED: 'Approved',
	REJECTED: 'Rejected',
};

export const quoteStatusStyles: Record<QuoteStatus, string> = {
	DRAFT: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
	SENT: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
	APPROVED: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
	REJECTED: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
};

export const quoteItemTypeLabels: Record<QuoteItemType, string> = {
	SPARE_PART: 'Spare Part',
	MATERIAL: 'Material',
	LABOR: 'Labor',
	SERVICE: 'Service',
};

export const defaultQuoteItem = (): CreateQuoteItemInput => ({
	itemType: 'LABOR',
	itemCode: '',
	description: '',
	quantity: 1,
	unitPrice: 0,
	totalPrice: 0,
});

export const defaultQuoteFormValues: CreateQuoteInput = {
	customerId: '',
	vehicleId: '',
	notes: '',
	taxAmount: 0,
	items: [defaultQuoteItem()],
};

export function calculateLineTotal(quantity: number, unitPrice: number) {
	return quantity * unitPrice;
}

export function calculateQuoteSummary(
	items: CreateQuoteItemInput[] = [],
	taxAmount = 0
) {
	const subtotal = items.reduce(
		(sum, item) => sum + calculateLineTotal(item.quantity, item.unitPrice),
		0
	);
	return {
		subtotal,
		taxAmount,
		totalAmount: subtotal + taxAmount,
	};
}

export const quoteStatusOptions = QUOTE_STATUSES.map((status) => ({
	value: status,
	label: quoteStatusLabels[status],
}));

export const quoteItemTypeOptions = QUOTE_ITEM_TYPES.map((type) => ({
	value: type,
	label: quoteItemTypeLabels[type],
}));
