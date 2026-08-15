import type {
	ActionReducerMapBuilder,
	AsyncThunk,
	Draft,
} from '@reduxjs/toolkit';
import type { PaginatedResult } from '@/types';
import { markFulfilled, markPending, markRejected } from './async-state';
import type { EntityListState } from './slices/slice-state';

type EntityWithId = { _id: string };

type CrudThunkBundle = {
	fetchList: AsyncThunk<unknown, unknown, { rejectValue: string }>;
	fetchById: AsyncThunk<unknown, string, { rejectValue: string }>;
	createOne: AsyncThunk<unknown, unknown, { rejectValue: string }>;
	updateOne: AsyncThunk<unknown, unknown, { rejectValue: string }>;
	removeOne: AsyncThunk<string, string, { rejectValue: string }>;
};

export function updateEntityInState<
	T extends EntityWithId,
	F extends Record<string, unknown>,
>(state: Draft<EntityListState<T, F>>, entity: T) {
	const index = state.list.data.findIndex((item) => item._id === entity._id);
	if (index >= 0) {
		state.list.data[index] = entity as Draft<T>;
	}
	if (state.detail.data?._id === entity._id) {
		state.detail.data = entity as Draft<T>;
	}
}

export function addEntityCrudExtraReducers<
	T extends EntityWithId,
	F extends Record<string, unknown>,
>(
	builder: ActionReducerMapBuilder<EntityListState<T, F>>,
	thunks: CrudThunkBundle
) {
	builder
		.addCase(thunks.fetchList.pending, (state) => {
			markPending(state.list);
		})
		.addCase(thunks.fetchList.fulfilled, (state, action) => {
			const payload = action.payload as PaginatedResult<T>;
			markFulfilled(state.list);
			state.list.data = payload.data as Draft<T>[];
			state.list.pagination = payload.meta;
		})
		.addCase(thunks.fetchList.rejected, (state, action) => {
			markRejected(state.list, action.payload ?? 'Failed to load list');
		})
		.addCase(thunks.fetchById.pending, (state) => {
			markPending(state.detail);
		})
		.addCase(thunks.fetchById.fulfilled, (state, action) => {
			markFulfilled(state.detail);
			state.detail.data = action.payload as Draft<T>;
		})
		.addCase(thunks.fetchById.rejected, (state, action) => {
			markRejected(state.detail, action.payload ?? 'Failed to load record');
		})
		.addCase(thunks.createOne.pending, (state) => {
			markPending(state.mutation);
		})
		.addCase(thunks.createOne.fulfilled, (state, action) => {
			const entity = action.payload as T;
			markFulfilled(state.mutation);
			state.list.data = [entity as Draft<T>, ...state.list.data];
			state.list.pagination.total += 1;
		})
		.addCase(thunks.createOne.rejected, (state, action) => {
			markRejected(state.mutation, action.payload ?? 'Failed to create record');
		})
		.addCase(thunks.updateOne.pending, (state) => {
			markPending(state.mutation);
		})
		.addCase(thunks.updateOne.fulfilled, (state, action) => {
			const entity = action.payload as T;
			markFulfilled(state.mutation);
			updateEntityInState(state, entity);
		})
		.addCase(thunks.updateOne.rejected, (state, action) => {
			markRejected(state.mutation, action.payload ?? 'Failed to update record');
		})
		.addCase(thunks.removeOne.pending, (state) => {
			markPending(state.mutation);
		})
		.addCase(thunks.removeOne.fulfilled, (state, action) => {
			markFulfilled(state.mutation);
			state.list.data = state.list.data.filter(
				(item) => item._id !== action.payload
			);
			if (state.detail.data?._id === action.payload) {
				state.detail.data = null;
				state.detail.status = 'idle';
			}
			state.list.pagination.total = Math.max(0, state.list.pagination.total - 1);
		})
		.addCase(thunks.removeOne.rejected, (state, action) => {
			markRejected(state.mutation, action.payload ?? 'Failed to delete record');
		});
}

export function addEntityMutationExtraReducers<
	T extends EntityWithId,
	F extends Record<string, unknown>,
	Returned,
	Arg,
>(
	builder: ActionReducerMapBuilder<EntityListState<T, F>>,
	thunk: AsyncThunk<Returned, Arg, { rejectValue: string }>,
	options: {
		onFulfilled?: (
			state: Draft<EntityListState<T, F>>,
			payload: Returned
		) => void;
		errorMessage?: string;
	}
) {
	builder
		.addCase(thunk.pending, (state) => {
			markPending(state.mutation);
		})
		.addCase(thunk.fulfilled, (state, action) => {
			markFulfilled(state.mutation);
			options.onFulfilled?.(state, action.payload);
		})
		.addCase(thunk.rejected, (state, action) => {
			markRejected(
				state.mutation,
				action.payload ?? options.errorMessage ?? 'Request failed'
			);
		});
}

/** @deprecated Use addEntityCrudExtraReducers */
export const addListCrudExtraReducers = addEntityCrudExtraReducers;
