import { DEFAULT_LIMIT, DEFAULT_PAGE, MAX_LIMIT } from '@/constants';
import type { PaginatedResult, PaginationMeta, SearchParams, SortOrder } from '@/types';
import type { Model } from 'mongoose';

export type RepositorySearchOptions = SearchParams & {
	filter?: Record<string, unknown>;
};

export function parsePagination(params: SearchParams = {}) {
	const page = Math.max(1, params.page ?? DEFAULT_PAGE);
	const limit = Math.min(MAX_LIMIT, Math.max(1, params.limit ?? DEFAULT_LIMIT));
	const skip = (page - 1) * limit;
	return { page, limit, skip };
}

export function buildPaginationMeta(
	total: number,
	page: number,
	limit: number
): PaginationMeta {
	return {
		page,
		limit,
		total,
		totalPages: Math.ceil(total / limit) || 1,
	};
}

export function buildSort(sortBy?: string, sortOrder: SortOrder = 'desc') {
	if (!sortBy) return { createdAt: -1 } as const;
	return { [sortBy]: sortOrder === 'asc' ? 1 : -1 } as Record<string, 1 | -1>;
}

export class BaseRepository<TDoc> {
	constructor(protected readonly model: Model<TDoc>) {}

	async findById(id: string) {
		return this.model.findById(id).lean().exec();
	}

	async findOne(filter: Record<string, unknown>) {
		return this.model.findOne(filter).lean().exec();
	}

	async create(data: Partial<TDoc>) {
		const doc = await this.model.create(data);
		return doc.toObject();
	}

	async updateById(id: string, data: Partial<TDoc>) {
		return this.model
			.findByIdAndUpdate(id, data, { new: true, runValidators: true })
			.lean()
			.exec();
	}

	async deleteById(id: string) {
		return this.model.findByIdAndDelete(id).lean().exec();
	}

	async search(options: RepositorySearchOptions = {}): Promise<PaginatedResult<unknown>> {
		const { page, limit, skip } = parsePagination(options);
		const filter = options.filter ?? {};
		const sort = buildSort(options.sortBy, options.sortOrder);

		const [data, total] = await Promise.all([
			this.model.find(filter).sort(sort).skip(skip).limit(limit).lean().exec(),
			this.model.countDocuments(filter).exec(),
		]);

		return {
			data,
			meta: buildPaginationMeta(total, page, limit),
		};
	}

	async count(filter: Record<string, unknown> = {}) {
		return this.model.countDocuments(filter).exec();
	}
}
