import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { SearchDashboardInput } from '@/schemas/dashboard.schema';
import type { DashboardData } from '@/types';
import { buildQueryString } from '@/utils/api-client';
import {
	clearAsyncError,
	createAsyncState,
	markFulfilled,
	markPending,
	markRejected,
	type AsyncState,
} from '../async-state';
import { getThunkError, requestApi } from '../thunk-utils';

type DashboardState = AsyncState<DashboardData | null>;

const initialState: DashboardState = createAsyncState<DashboardData | null>(null);

export const fetchDashboard = createAsyncThunk<
	DashboardData,
	SearchDashboardInput | void,
	{ rejectValue: string }
>('dashboard/fetch', async (params, { rejectWithValue }) => {
	try {
		const query = params ? buildQueryString(params) : '';
		return await requestApi<DashboardData>(`/api/dashboard${query}`);
	} catch (error) {
		return rejectWithValue(getThunkError(error));
	}
});

const dashboardSlice = createSlice({
	name: 'dashboard',
	initialState,
	reducers: {
		clearDashboardError(state) {
			clearAsyncError(state);
		},
		resetDashboard(state) {
			state.data = null;
			state.status = 'idle';
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchDashboard.pending, (state) => {
				markPending(state);
			})
			.addCase(fetchDashboard.fulfilled, (state, action) => {
				markFulfilled(state);
				state.data = action.payload;
			})
			.addCase(fetchDashboard.rejected, (state, action) => {
				markRejected(state, action.payload ?? 'Failed to load dashboard');
			});
	},
});

export const { clearDashboardError, resetDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;
