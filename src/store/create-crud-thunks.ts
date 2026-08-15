import { createAsyncThunk } from '@reduxjs/toolkit';
import type { PaginatedResult } from '@/types';
import { buildQueryString } from '@/utils/api-client';
import { getThunkError, requestApi } from './thunk-utils';

type SearchParams = Record<string, string | number | boolean | undefined>;

export function createCrudThunks<
	TEntity,
	TCreate,
	TUpdate extends { id: string },
	TSearch extends SearchParams,
>(sliceName: string, basePath: string) {
	const fetchList = createAsyncThunk<
		PaginatedResult<TEntity>,
		TSearch,
		{ rejectValue: string }
	>(`${sliceName}/fetchList`, async (params, { rejectWithValue }) => {
		try {
			return await requestApi<PaginatedResult<TEntity>>(
				`${basePath}${buildQueryString(params)}`
			);
		} catch (error) {
			return rejectWithValue(getThunkError(error));
		}
	});

	const fetchById = createAsyncThunk<TEntity, string, { rejectValue: string }>(
		`${sliceName}/fetchById`,
		async (id, { rejectWithValue }) => {
			try {
				return await requestApi<TEntity>(`${basePath}/${id}`);
			} catch (error) {
				return rejectWithValue(getThunkError(error));
			}
		}
	);

	const createOne = createAsyncThunk<TEntity, TCreate, { rejectValue: string }>(
		`${sliceName}/create`,
		async (data, { rejectWithValue }) => {
			try {
				return await requestApi<TEntity>(basePath, {
					method: 'POST',
					body: JSON.stringify(data),
				});
			} catch (error) {
				return rejectWithValue(getThunkError(error));
			}
		}
	);

	const updateOne = createAsyncThunk<TEntity, TUpdate, { rejectValue: string }>(
		`${sliceName}/update`,
		async (data, { rejectWithValue }) => {
			try {
				const { id, ...payload } = data;
				return await requestApi<TEntity>(`${basePath}/${id}`, {
					method: 'PATCH',
					body: JSON.stringify(payload),
				});
			} catch (error) {
				return rejectWithValue(getThunkError(error));
			}
		}
	);

	const removeOne = createAsyncThunk<string, string, { rejectValue: string }>(
		`${sliceName}/remove`,
		async (id, { rejectWithValue }) => {
			try {
				await requestApi(`${basePath}/${id}`, { method: 'DELETE' });
				return id;
			} catch (error) {
				return rejectWithValue(getThunkError(error));
			}
		}
	);

	return { fetchList, fetchById, createOne, updateOne, removeOne };
}

export type CrudThunks<
	TEntity,
	TCreate,
	TUpdate extends { id: string },
	TSearch extends SearchParams,
> = ReturnType<
	typeof createCrudThunks<TEntity, TCreate, TUpdate, TSearch>
>;
