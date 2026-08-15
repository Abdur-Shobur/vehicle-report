import type { ApiResponse } from '@/lib/api/response';

export function getThunkError(error: unknown): string {
	if (typeof error === 'string') return error;
	if (error instanceof Error) return error.message;
	return 'Something went wrong';
}

export async function unwrapApi<T>(response: ApiResponse<T>): Promise<T> {
	if (!response.success) {
		throw new Error(response.message);
	}
	return response.data;
}

export async function requestApi<T>(
	url: string,
	options?: RequestInit
): Promise<T> {
	const { apiClient } = await import('@/utils/api-client');
	return unwrapApi(await apiClient<T>(url, options));
}
