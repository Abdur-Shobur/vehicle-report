import type { ApiResponse } from '@/lib/api/response';

export async function apiClient<T>(
	url: string,
	options?: RequestInit
): Promise<ApiResponse<T>> {
	const response = await fetch(url, {
		headers: {
			'Content-Type': 'application/json',
			...options?.headers,
		},
		...options,
	});

	return response.json() as Promise<ApiResponse<T>>;
}

export function buildQueryString(
	params: Record<string, string | number | boolean | undefined>
) {
	const searchParams = new URLSearchParams();
	Object.entries(params).forEach(([key, value]) => {
		if (value === undefined || value === '') return;
		searchParams.set(key, String(value));
	});
	const query = searchParams.toString();
	return query ? `?${query}` : '';
}
