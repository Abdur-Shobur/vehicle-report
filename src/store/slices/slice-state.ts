import type { PaginationMeta } from '@/types';
import {
	clearAsyncError,
	createAsyncState,
	type AsyncState,
} from '../async-state';

export type { AsyncState, RequestStatus } from '../async-state';
export { createAsyncState, clearAsyncError };

export type EntityListState<
	T,
	F extends Record<string, unknown> = Record<string, unknown>,
> = {
	list: AsyncState<T[]> & { pagination: PaginationMeta };
	detail: AsyncState<T | null>;
	mutation: AsyncState<null>;
	filters: F;
};

const defaultPagination = (): PaginationMeta => ({
	page: 1,
	limit: 10,
	total: 0,
	totalPages: 0,
});

export function createEntityListInitialState<
	T,
	F extends Record<string, unknown> = Record<string, unknown>,
>(filters: F): EntityListState<T, F> {
	return {
		list: {
			...createAsyncState<T[]>([]),
			pagination: defaultPagination(),
		},
		detail: createAsyncState<T | null>(null),
		mutation: createAsyncState<null>(null),
		filters,
	};
}

/** Safe fallback when a slice may be undefined during rehydration. */
export function createEmptyEntityListState<
	T,
	F extends Record<string, unknown>,
>(filters: F): EntityListState<T, F> {
	return createEntityListInitialState<T, F>(filters);
}

// Legacy aliases kept for gradual migration in non-entity slices.
export type ListState<T, F extends Record<string, unknown> = Record<string, unknown>> =
	EntityListState<T, F>;

export const createListInitialState = createEntityListInitialState;

export type AsyncSliceState<T> = AsyncState<T>;

export const createAsyncSliceState = createAsyncState;
