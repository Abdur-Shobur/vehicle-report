import type { PaginatedResult, PaginationMeta } from '@/types';

export type ApiSuccessResponse<T> = {
	success: true;
	message: string;
	data: T;
};

export type ApiErrorResponse = {
	success: false;
	message: string;
	errors?: Record<string, string[]>;
};

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export function successResponse<T>(
	data: T,
	message = 'Success'
): ApiSuccessResponse<T> {
	return { success: true, message, data };
}

export function errorResponse(
	message: string,
	errors?: Record<string, string[]>
): ApiErrorResponse {
	return { success: false, message, errors };
}

export function paginatedResponse<T>(
	data: T[],
	meta: PaginationMeta,
	message = 'Success'
): ApiSuccessResponse<PaginatedResult<T>> {
	return successResponse({ data, meta }, message);
}
