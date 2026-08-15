import type {
	CreateCustomerInput,
	SearchCustomerInput,
	UpdateCustomerInput,
} from '@/schemas/customer.schema';
import type { Customer } from '@/types';
import { createEntitySlice } from '../create-entity-slice';

type CustomerFilters = {
	search: string;
	city: string;
};

const { slice: customerSlice, thunks: customerThunks } = createEntitySlice<
	Customer,
	CustomerFilters,
	CreateCustomerInput,
	UpdateCustomerInput,
	SearchCustomerInput
>({
	name: 'customer',
	basePath: '/api/customers',
	filters: { search: '', city: '' },
});

export const {
	setFilters: setCustomerFilters,
	clearListError: clearCustomerError,
	clearDetailError: clearCustomerDetailError,
	clearMutationError: clearCustomerMutationError,
	clearSelected: clearSelectedCustomer,
	resetState: resetCustomerState,
} = customerSlice.actions;

export const {
	fetchList: fetchCustomers,
	fetchById: fetchCustomerById,
	createOne: createCustomer,
	updateOne: updateCustomer,
	removeOne: deleteCustomer,
} = customerThunks;

export default customerSlice.reducer;
