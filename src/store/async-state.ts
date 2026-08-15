export type RequestStatus = 'idle' | 'pending' | 'fulfilled' | 'rejected';

export type AsyncState<T> = {
	status: RequestStatus;
	error: string | null;
	data: T;
};

export function createAsyncState<T>(data: T): AsyncState<T> {
	return {
		status: 'idle',
		error: null,
		data,
	};
}

export function markPending<T>(state: AsyncState<T>) {
	state.status = 'pending';
	state.error = null;
}

export function markFulfilled<T>(state: AsyncState<T>) {
	state.status = 'fulfilled';
	state.error = null;
}

export function markRejected<T>(state: AsyncState<T>, error: string) {
	state.status = 'rejected';
	state.error = error;
}

export function resetAsyncState<T>(state: AsyncState<T>, data: T) {
	state.status = 'idle';
	state.error = null;
	state.data = data;
}

export function clearAsyncError<T>(state: AsyncState<T>) {
	state.error = null;
	if (state.status === 'rejected') {
		state.status = 'idle';
	}
}

export type AsyncMeta = {
	status: RequestStatus;
	error: string | null;
	loading: boolean;
	fetching: boolean;
	isIdle: boolean;
	isSuccess: boolean;
	isError: boolean;
};

export function getAsyncMeta<T>(
	asyncState: AsyncState<T>,
	isEmpty: (data: T) => boolean
): AsyncMeta {
	const fetching = asyncState.status === 'pending';
	const loading = fetching && isEmpty(asyncState.data);

	return {
		status: asyncState.status,
		error: asyncState.error,
		loading,
		fetching,
		isIdle: asyncState.status === 'idle',
		isSuccess: asyncState.status === 'fulfilled',
		isError: asyncState.status === 'rejected',
	};
}
