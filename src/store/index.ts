import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
	persistReducer,
	FLUSH,
	REHYDRATE,
	PAUSE,
	PERSIST,
	PURGE,
	REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { rootReducer } from './slices';

const persistConfig = {
	key: 'erp-root',
	storage,
	whitelist: ['auth'],
};

const persistedReducer = persistReducer(
	persistConfig,
	combineReducers(rootReducer)
);

export const makeStore = () => {
	return configureStore({
		reducer: persistedReducer,
		middleware: (getDefaultMiddleware) =>
			getDefaultMiddleware({
				serializableCheck: {
					ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
				},
			}),
		devTools: process.env.NODE_ENV !== 'production',
	});
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

let store: AppStore | undefined;

export function getStore() {
	if (!store) {
		store = makeStore();
	}
	return store;
}

export { createCrudThunks, type CrudThunks } from './create-crud-thunks';
export { createEntitySlice } from './create-entity-slice';
export {
	addEntityCrudExtraReducers,
	addEntityMutationExtraReducers,
	addListCrudExtraReducers,
	updateEntityInState,
} from './entity-extra-reducers';
export {
	createAsyncState,
	getAsyncMeta,
	markFulfilled,
	markPending,
	markRejected,
	type AsyncState,
	type RequestStatus,
} from './async-state';
export {
	selectDetailView,
	selectListView,
	selectMutationView,
	selectAnyError,
} from './selectors/entity-selectors';
export { getThunkError, requestApi, unwrapApi } from './thunk-utils';
