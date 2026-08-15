import { createAsyncThunk } from '@reduxjs/toolkit';
import type {
	CreateQuoteInput,
	SearchQuoteInput,
	UpdateQuoteInput,
} from '@/schemas/quote.schema';
import type { Quote, QuoteStatus } from '@/types';
import { createEntitySlice } from '../create-entity-slice';
import {
	addEntityMutationExtraReducers,
	updateEntityInState,
} from '../entity-extra-reducers';
import { getThunkError, requestApi } from '../thunk-utils';

type QuoteFilters = {
	search: string;
	status: QuoteStatus | '';
	customerId: string;
	vehicleId: string;
};

export const approveQuote = createAsyncThunk<
	Quote,
	string,
	{ rejectValue: string }
>('quote/approve', async (id, { rejectWithValue }) => {
	try {
		return await requestApi<Quote>(`/api/quotes/${id}/approve`, {
			method: 'POST',
		});
	} catch (error) {
		return rejectWithValue(getThunkError(error));
	}
});

export const rejectQuote = createAsyncThunk<
	Quote,
	{ id: string; notes?: string },
	{ rejectValue: string }
>('quote/reject', async ({ id, notes }, { rejectWithValue }) => {
	try {
		return await requestApi<Quote>(`/api/quotes/${id}/reject`, {
			method: 'POST',
			body: JSON.stringify({ notes }),
		});
	} catch (error) {
		return rejectWithValue(getThunkError(error));
	}
});

export const markQuoteSent = createAsyncThunk<
	Quote,
	string,
	{ rejectValue: string }
>('quote/markSent', async (id, { rejectWithValue }) => {
	try {
		return await requestApi<Quote>(`/api/quotes/${id}/send`, {
			method: 'POST',
		});
	} catch (error) {
		return rejectWithValue(getThunkError(error));
	}
});

const { slice: quoteSlice, thunks: quoteThunks } = createEntitySlice<
	Quote,
	QuoteFilters,
	CreateQuoteInput,
	UpdateQuoteInput,
	SearchQuoteInput
>({
	name: 'quote',
	basePath: '/api/quotes',
	filters: { search: '', status: '', customerId: '', vehicleId: '' },
	extendReducers: (builder) => {
		addEntityMutationExtraReducers(builder, approveQuote, {
			onFulfilled: (state, quote) => updateEntityInState(state, quote),
			errorMessage: 'Failed to approve quote',
		});
		addEntityMutationExtraReducers(builder, rejectQuote, {
			onFulfilled: (state, quote) => updateEntityInState(state, quote),
			errorMessage: 'Failed to reject quote',
		});
		addEntityMutationExtraReducers(builder, markQuoteSent, {
			onFulfilled: (state, quote) => updateEntityInState(state, quote),
			errorMessage: 'Failed to mark quote as sent',
		});
	},
});

export const {
	setFilters: setQuoteFilters,
	clearListError: clearQuoteError,
	clearDetailError: clearQuoteDetailError,
	clearMutationError: clearQuoteMutationError,
	clearSelected: clearSelectedQuote,
	resetState: resetQuoteState,
} = quoteSlice.actions;

export const {
	fetchList: fetchQuotes,
	fetchById: fetchQuoteById,
	createOne: createQuote,
	updateOne: updateQuote,
	removeOne: deleteQuote,
} = quoteThunks;

export default quoteSlice.reducer;
