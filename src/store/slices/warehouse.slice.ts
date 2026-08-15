import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
	CreateSparePartInput,
	SearchSparePartInput,
	UpdateSparePartInput,
} from '@/schemas/warehouse.schema';
import type { SparePart, SparePartCategory } from '@/types';
import {
	clearAsyncError,
	createAsyncState,
	markFulfilled,
	markPending,
	markRejected,
	type AsyncState,
} from '../async-state';
import { createCrudThunks } from '../create-crud-thunks';
import {
	addEntityCrudExtraReducers,
	updateEntityInState,
} from '../entity-extra-reducers';
import { getThunkError, requestApi } from '../thunk-utils';
import { createEntityListInitialState } from './slice-state';

type WarehouseFilters = {
	search: string;
	categoryId: string;
	supplierId: string;
	lowStock: boolean | undefined;
};

type WarehouseState = ReturnType<
	typeof createEntityListInitialState<SparePart, WarehouseFilters>
> & {
	categories: AsyncState<SparePartCategory[]>;
};

const initialState: WarehouseState = {
	...createEntityListInitialState<SparePart, WarehouseFilters>({
		search: '',
		categoryId: '',
		supplierId: '',
		lowStock: undefined,
	}),
	categories: createAsyncState<SparePartCategory[]>([]),
};

export const warehouseThunks = createCrudThunks<
	SparePart,
	CreateSparePartInput,
	UpdateSparePartInput,
	SearchSparePartInput
>('warehouse', '/api/spare-parts');

export const fetchSparePartCategories = createAsyncThunk<
	SparePartCategory[],
	void,
	{ rejectValue: string }
>('warehouse/fetchCategories', async (_, { rejectWithValue }) => {
	try {
		return await requestApi<SparePartCategory[]>('/api/spare-part-categories');
	} catch (error) {
		return rejectWithValue(getThunkError(error));
	}
});

export const adjustSparePartStock = createAsyncThunk<
	SparePart,
	{ id: string; quantity: number; reason?: string },
	{ rejectValue: string }
>(
	'warehouse/adjustStock',
	async ({ id, quantity, reason }, { rejectWithValue }) => {
		try {
			return await requestApi<SparePart>(`/api/spare-parts/${id}/stock`, {
				method: 'PATCH',
				body: JSON.stringify({ quantity, reason }),
			});
		} catch (error) {
			return rejectWithValue(getThunkError(error));
		}
	}
);

const warehouseSlice = createSlice({
	name: 'warehouse',
	initialState,
	reducers: {
		setWarehouseFilters(
			state,
			action: PayloadAction<Partial<WarehouseFilters>>
		) {
			state.filters = { ...state.filters, ...action.payload };
		},
		clearListError(state) {
			clearAsyncError(state.list);
		},
		clearDetailError(state) {
			clearAsyncError(state.detail);
		},
		clearMutationError(state) {
			clearAsyncError(state.mutation);
		},
		clearCategoriesError(state) {
			clearAsyncError(state.categories);
		},
		clearSelectedSparePart(state) {
			state.detail.data = null;
			state.detail.status = 'idle';
			state.detail.error = null;
		},
		resetWarehouseState() {
			return initialState;
		},
	},
	extraReducers: (builder) => {
		addEntityCrudExtraReducers(builder, warehouseThunks);

		builder
			.addCase(fetchSparePartCategories.pending, (state) => {
				markPending(state.categories);
			})
			.addCase(fetchSparePartCategories.fulfilled, (state, action) => {
				markFulfilled(state.categories);
				state.categories.data = action.payload;
			})
			.addCase(fetchSparePartCategories.rejected, (state, action) => {
				markRejected(
					state.categories,
					action.payload ?? 'Failed to load categories'
				);
			})
			.addCase(adjustSparePartStock.pending, (state) => {
				markPending(state.mutation);
			})
			.addCase(adjustSparePartStock.fulfilled, (state, action) => {
				markFulfilled(state.mutation);
				updateEntityInState(state, action.payload);
			})
			.addCase(adjustSparePartStock.rejected, (state, action) => {
				markRejected(
					state.mutation,
					action.payload ?? 'Failed to adjust stock'
				);
			});
	},
});

export const {
	setWarehouseFilters,
	clearListError: clearWarehouseError,
	clearDetailError: clearWarehouseDetailError,
	clearMutationError: clearWarehouseMutationError,
	clearCategoriesError,
	clearSelectedSparePart,
	resetWarehouseState,
} = warehouseSlice.actions;

export const {
	fetchList: fetchSpareParts,
	fetchById: fetchSparePartById,
	createOne: createSparePart,
	updateOne: updateSparePart,
	removeOne: deleteSparePart,
} = warehouseThunks;

export default warehouseSlice.reducer;
