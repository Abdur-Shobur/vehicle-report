import type {
	CreateSupplierInput,
	SearchSupplierInput,
	UpdateSupplierInput,
} from '@/schemas/supplier.schema';
import type { Supplier } from '@/types';
import { createEntitySlice } from '../create-entity-slice';

type SupplierFilters = {
	search: string;
};

const { slice: supplierSlice, thunks: supplierThunks } = createEntitySlice<
	Supplier,
	SupplierFilters,
	CreateSupplierInput,
	UpdateSupplierInput,
	SearchSupplierInput
>({
	name: 'supplier',
	basePath: '/api/suppliers',
	filters: { search: '' },
});

export const {
	setFilters: setSupplierFilters,
	clearListError: clearSupplierError,
	clearDetailError: clearSupplierDetailError,
	clearMutationError: clearSupplierMutationError,
	clearSelected: clearSelectedSupplier,
	resetState: resetSupplierState,
} = supplierSlice.actions;

export const {
	fetchList: fetchSuppliers,
	fetchById: fetchSupplierById,
	createOne: createSupplier,
	updateOne: updateSupplier,
	removeOne: deleteSupplier,
} = supplierThunks;

export default supplierSlice.reducer;
