import type { CreateCustomerInput } from '@/schemas/customer.schema';

export function generateCustomerCode() {
	const suffix = Date.now().toString().slice(-6);
	return `CUS-${suffix}`;
}

export const defaultCustomerFormValues: CreateCustomerInput = {
	customerCode: '',
	companyName: '',
	contactPerson: '',
	phone: '',
	email: '',
	address: '',
	city: '',
	notes: '',
};

export const activityActionLabels: Record<string, string> = {
	CREATE: 'Created',
	UPDATE: 'Updated',
	DELETE: 'Deleted',
	STATUS_CHANGE: 'Status changed',
};
