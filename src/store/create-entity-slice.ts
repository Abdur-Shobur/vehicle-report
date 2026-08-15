import {
	createSlice,
	type ActionReducerMapBuilder,
	type PayloadAction,
	type SliceCaseReducers,
} from '@reduxjs/toolkit';
import { clearAsyncError } from './async-state';
import { createCrudThunks } from './create-crud-thunks';
import {
	addEntityCrudExtraReducers,
	updateEntityInState,
} from './entity-extra-reducers';
import {
	createEntityListInitialState,
	type EntityListState,
} from './slices/slice-state';

type EntityWithId = { _id: string };
type SearchParams = Record<string, string | number | boolean | undefined>;

type EntitySliceConfig<
	T extends EntityWithId,
	F extends Record<string, unknown>,
	TCreate,
	TUpdate extends { id: string },
	TSearch extends SearchParams,
	TExtra extends Record<string, unknown> = Record<string, never>,
> = {
	name: string;
	basePath: string;
	filters: F;
	extraInitialState?: TExtra;
	extendReducers?: (
		builder: ActionReducerMapBuilder<EntityListState<T, F> & TExtra>,
		context: {
			thunks: ReturnType<
				typeof createCrudThunks<T, TCreate, TUpdate, TSearch>
			>;
			updateEntity: typeof updateEntityInState;
		}
	) => void;
};

export function createEntitySlice<
	T extends EntityWithId,
	F extends Record<string, unknown>,
	TCreate,
	TUpdate extends { id: string },
	TSearch extends SearchParams,
	TExtra extends Record<string, unknown> = Record<string, never>,
>(config: EntitySliceConfig<T, F, TCreate, TUpdate, TSearch, TExtra>) {
	type State = EntityListState<T, F> & TExtra;

	const thunks = createCrudThunks<T, TCreate, TUpdate, TSearch>(
		config.name,
		config.basePath
	);

	const baseInitialState = createEntityListInitialState<T, F>(config.filters);
	const initialState = {
		...baseInitialState,
		...config.extraInitialState,
	} as State;

	const reducers = {
		setFilters(state: State, action: PayloadAction<Partial<F>>) {
			state.filters = { ...state.filters, ...action.payload };
		},
		clearListError(state: State) {
			clearAsyncError(state.list);
		},
		clearDetailError(state: State) {
			clearAsyncError(state.detail);
		},
		clearMutationError(state: State) {
			clearAsyncError(state.mutation);
		},
		clearSelected(state: State) {
			state.detail.data = null;
			state.detail.status = 'idle';
			state.detail.error = null;
		},
		resetState() {
			return initialState;
		},
	} satisfies SliceCaseReducers<State>;

	const slice = createSlice({
		name: config.name,
		initialState,
		reducers,
		extraReducers: (builder) => {
			addEntityCrudExtraReducers(builder, thunks);
			config.extendReducers?.(builder, {
				thunks,
				updateEntity: updateEntityInState,
			});
		},
	});

	return { slice, thunks, initialState };
}
