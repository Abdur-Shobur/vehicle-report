import { connectDB } from '@/lib/db';
import { NotFoundError } from '@/lib/api/errors';
import { serializeDoc, serializeDocs } from '@/lib/api/serialize';
import type { PaginatedResult, SearchParams } from '@/types';
import type { BaseRepository } from '@/lib/api/pagination';
import { logActivity } from '@/services/activity-log.service';

export type ServiceContext = {
	userId?: string;
};

type MongoDoc = Record<string, unknown> & { _id?: unknown };

export abstract class BaseService<TDoc> {
	constructor(
		protected readonly repository: BaseRepository<TDoc>,
		protected readonly moduleName: string,
		protected readonly entityType: string
	) {}

	protected async ensureDb() {
		await connectDB();
	}

	protected async logCreate(
		entityId: string,
		newData: Record<string, unknown>,
		ctx?: ServiceContext
	) {
		if (!ctx?.userId) return;
		await logActivity({
			module: this.moduleName,
			action: 'CREATE',
			userId: ctx.userId,
			entityId,
			entityType: this.entityType,
			newData,
		});
	}

	protected async logUpdate(
		entityId: string,
		oldData: Record<string, unknown>,
		newData: Record<string, unknown>,
		ctx?: ServiceContext
	) {
		if (!ctx?.userId) return;
		await logActivity({
			module: this.moduleName,
			action: 'UPDATE',
			userId: ctx.userId,
			entityId,
			entityType: this.entityType,
			oldData,
			newData,
		});
	}

	protected async logDelete(
		entityId: string,
		oldData: Record<string, unknown>,
		ctx?: ServiceContext
	) {
		if (!ctx?.userId) return;
		await logActivity({
			module: this.moduleName,
			action: 'DELETE',
			userId: ctx.userId,
			entityId,
			entityType: this.entityType,
			oldData,
		});
	}

	protected async logStatusChange(
		entityId: string,
		oldData: Record<string, unknown>,
		newData: Record<string, unknown>,
		ctx?: ServiceContext
	) {
		if (!ctx?.userId) return;
		await logActivity({
			module: this.moduleName,
			action: 'STATUS_CHANGE',
			userId: ctx.userId,
			entityId,
			entityType: this.entityType,
			oldData,
			newData,
		});
	}

	protected ensureFound<T>(doc: T | null, message?: string): T {
		if (!doc) {
			throw new NotFoundError(message ?? `${this.entityType} not found`);
		}
		return doc;
	}

	protected serialize<T extends MongoDoc>(doc: T | null) {
		return serializeDoc(doc);
	}

	protected serializeList<T extends MongoDoc>(docs: T[]) {
		return serializeDocs(docs);
	}

	protected async searchWithFilter(
		query: SearchParams,
		filter: Record<string, unknown> = {}
	): Promise<PaginatedResult<MongoDoc>> {
		const result = await this.repository.search({
			page: query.page,
			limit: query.limit,
			sortBy: query.sortBy,
			sortOrder: query.sortOrder,
			filter,
		});

		return {
			data: this.serializeList(result.data as MongoDoc[]),
			meta: result.meta,
		};
	}
}
