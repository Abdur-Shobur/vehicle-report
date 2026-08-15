import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RoleName } from '@/types';
import {
	clearAsyncError,
	createAsyncState,
	markFulfilled,
	markPending,
	markRejected,
	type AsyncState,
} from '../async-state';
import { getThunkError, requestApi } from '../thunk-utils';

type AuthUser = {
	id: string;
	fullName: string;
	email: string;
	role: RoleName;
};

type AuthState = AsyncState<AuthUser | null> & {
	isAuthenticated: boolean;
};

const initialState: AuthState = {
	...createAsyncState<AuthUser | null>(null),
	isAuthenticated: false,
};

export const fetchCurrentUser = createAsyncThunk<
	AuthUser,
	void,
	{ rejectValue: string }
>('auth/fetchCurrentUser', async (_, { rejectWithValue }) => {
	try {
		return await requestApi<AuthUser>('/api/auth/me');
	} catch (error) {
		return rejectWithValue(getThunkError(error));
	}
});

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		setUser(state, action: PayloadAction<AuthUser | null>) {
			state.data = action.payload;
			state.isAuthenticated = Boolean(action.payload);
			if (action.payload) {
				state.status = 'fulfilled';
				state.error = null;
			}
		},
		clearAuth(state) {
			state.data = null;
			state.isAuthenticated = false;
			state.status = 'idle';
			state.error = null;
		},
		clearAuthError(state) {
			clearAsyncError(state);
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchCurrentUser.pending, (state) => {
				markPending(state);
			})
			.addCase(fetchCurrentUser.fulfilled, (state, action) => {
				markFulfilled(state);
				state.data = action.payload;
				state.isAuthenticated = true;
			})
			.addCase(fetchCurrentUser.rejected, (state, action) => {
				markRejected(state, action.payload ?? 'Failed to load session');
				state.data = null;
				state.isAuthenticated = false;
			});
	},
});

export const { setUser, clearAuth, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
