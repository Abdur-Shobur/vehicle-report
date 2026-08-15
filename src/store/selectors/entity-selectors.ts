import type { AsyncState } from '../async-state';
import { getAsyncMeta } from '../async-state';
import type { EntityListState } from '../slices/slice-state';

export function selectListView<T, F extends Record<string, unknown>>(
	slice: EntityListState<T, F>
) {
	const meta = getAsyncMeta(slice.list, (data) => data.length === 0);

	return {
		items: slice.list.data,
		pagination: slice.list.pagination,
		filters: slice.filters,
		...meta,
		isEmpty: meta.isSuccess && slice.list.data.length === 0,
	};
}

export function selectDetailView<T, F extends Record<string, unknown>>(
	slice: EntityListState<T, F>
) {
	const meta = getAsyncMeta(slice.detail, (data) => data === null);

	return {
		selected: slice.detail.data,
		...meta,
	};
}

export function selectMutationView(slice: {
	mutation: AsyncState<null>;
}) {
	return getAsyncMeta(slice.mutation, () => true);
}

export function selectAnyError<T, F extends Record<string, unknown>>(
	slice: EntityListState<T, F>
) {
	return slice.list.error ?? slice.detail.error ?? slice.mutation.error;
}
