import type { ActionCreatorWithoutPayload } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../index';
import {
	selectDetailView,
	selectListView,
	selectMutationView,
} from '../selectors/entity-selectors';
import type { EntityListState } from '../slices/slice-state';

const useAppDispatch = useDispatch.withTypes<AppDispatch>();
const useAppSelector = useSelector.withTypes<RootState>();

export function useEntityList<T, F extends Record<string, unknown>>(
	selectSlice: (state: RootState) => EntityListState<T, F> | undefined,
	clearListError: ActionCreatorWithoutPayload
) {
	const dispatch = useAppDispatch();
	const slice = useAppSelector(selectSlice);
	const view = selectListView(
		slice ?? ({
			list: { status: 'idle', error: null, data: [], pagination: { page: 1, limit: 10, total: 0, totalPages: 0 } },
			detail: { status: 'idle', error: null, data: null },
			mutation: { status: 'idle', error: null, data: null },
			filters: {} as F,
		} satisfies EntityListState<T, F>)
	);

	return {
		...view,
		clearError: () => dispatch(clearListError()),
	};
}

export function useEntityDetail<T, F extends Record<string, unknown>>(
	selectSlice: (state: RootState) => EntityListState<T, F> | undefined,
	clearDetailError: ActionCreatorWithoutPayload
) {
	const dispatch = useAppDispatch();
	const slice = useAppSelector(selectSlice);
	const view = selectDetailView(
		slice ?? ({
			list: { status: 'idle', error: null, data: [], pagination: { page: 1, limit: 10, total: 0, totalPages: 0 } },
			detail: { status: 'idle', error: null, data: null },
			mutation: { status: 'idle', error: null, data: null },
			filters: {} as F,
		} satisfies EntityListState<T, F>)
	);

	return {
		...view,
		clearError: () => dispatch(clearDetailError()),
	};
}

export function useEntityMutation(
	selectSlice: (state: RootState) => { mutation: EntityListState<unknown, Record<string, unknown>>['mutation'] } | undefined,
	clearMutationError: ActionCreatorWithoutPayload
) {
	const dispatch = useAppDispatch();
	const slice = useAppSelector(selectSlice);
	const mutation = slice?.mutation ?? {
		status: 'idle' as const,
		error: null,
		data: null,
	};

	return {
		...selectMutationView({ mutation }),
		clearError: () => dispatch(clearMutationError()),
	};
}
