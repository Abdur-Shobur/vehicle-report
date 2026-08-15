export type ID = string;

export type Timestamp = {
	createdAt: Date;
	updatedAt: Date;
};

export type AuditFields = {
	createdBy?: ID;
	updatedBy?: ID;
};

export type PaginationMeta = {
	page: number;
	limit: number;
	total: number;
	totalPages: number;
};

export type PaginatedResult<T> = {
	data: T[];
	meta: PaginationMeta;
};

export type SortOrder = 'asc' | 'desc';

export type SearchParams = {
	page?: number;
	limit?: number;
	search?: string;
	sortBy?: string;
	sortOrder?: SortOrder;
};
