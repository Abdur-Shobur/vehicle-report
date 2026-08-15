import { createAsyncThunk } from '@reduxjs/toolkit';
import type {
	CreateWorkOrderInput,
	SearchWorkOrderInput,
	UpdateWorkOrderInput,
} from '@/schemas/work-order.schema';
import type { WorkOrder, WorkOrderStatus } from '@/types';
import { createEntitySlice } from '../create-entity-slice';
import {
	addEntityMutationExtraReducers,
	updateEntityInState,
} from '../entity-extra-reducers';
import { getThunkError, requestApi } from '../thunk-utils';

type WorkOrderFilters = {
	search: string;
	status: WorkOrderStatus | '';
	customerId: string;
	vehicleId: string;
	workType: string;
};

export const changeWorkOrderStatus = createAsyncThunk<
	WorkOrder,
	{ id: string; status: WorkOrderStatus },
	{ rejectValue: string }
>('workOrder/changeStatus', async ({ id, status }, { rejectWithValue }) => {
	try {
		return await requestApi<WorkOrder>(`/api/work-orders/${id}/status`, {
			method: 'PATCH',
			body: JSON.stringify({ status }),
		});
	} catch (error) {
		return rejectWithValue(getThunkError(error));
	}
});

const { slice: workOrderSlice, thunks: workOrderThunks } = createEntitySlice<
	WorkOrder,
	WorkOrderFilters,
	CreateWorkOrderInput,
	UpdateWorkOrderInput,
	SearchWorkOrderInput
>({
	name: 'workOrder',
	basePath: '/api/work-orders',
	filters: {
		search: '',
		status: '',
		customerId: '',
		vehicleId: '',
		workType: '',
	},
	extendReducers: (builder) => {
		addEntityMutationExtraReducers(builder, changeWorkOrderStatus, {
			onFulfilled: (state, workOrder) => updateEntityInState(state, workOrder),
			errorMessage: 'Failed to change status',
		});
	},
});

export const {
	setFilters: setWorkOrderFilters,
	clearListError: clearWorkOrderError,
	clearDetailError: clearWorkOrderDetailError,
	clearMutationError: clearWorkOrderMutationError,
	clearSelected: clearSelectedWorkOrder,
	resetState: resetWorkOrderState,
} = workOrderSlice.actions;

export const {
	fetchList: fetchWorkOrders,
	fetchById: fetchWorkOrderById,
	createOne: createWorkOrder,
	updateOne: updateWorkOrder,
	removeOne: deleteWorkOrder,
} = workOrderThunks;

export default workOrderSlice.reducer;
