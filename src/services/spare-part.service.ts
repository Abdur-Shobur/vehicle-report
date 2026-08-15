import type {
	CreateSparePartInput,
	SearchSparePartInput,
	UpdateSparePartInput,
} from '@/schemas/warehouse.schema';
import { SparePartPriceHistoryModel } from '@/lib/db';
import {
	sparePartCategoryRepository,
	sparePartRepository,
} from '@/repositories/warehouse.repository';
import { BaseService } from './base.service';
import { buildTextSearchFilter } from './utils';

class SparePartService extends BaseService<unknown> {
	constructor() {
		super(sparePartRepository, 'Warehouse', 'SparePart');
	}

	async list(query: SearchSparePartInput) {
		await this.ensureDb();
		const filter: Record<string, unknown> = {};
		if (query.categoryId) filter.categoryId = query.categoryId;
		if (query.supplierId) filter.supplierId = query.supplierId;
		if (query.lowStock) {
			filter.$expr = { $lte: ['$stockQty', '$minimumStock'] };
		}

		const textFilter = buildTextSearchFilter(query.search, [
			'itemCode',
			'description',
		]);
		if (textFilter) Object.assign(filter, textFilter);

		return this.searchWithFilter(query, filter);
	}

	async getById(id: string) {
		await this.ensureDb();
		return this.serialize(
			this.ensureFound(await sparePartRepository.findById(id)) as Record<
				string,
				unknown
			>
		);
	}

	async create(data: CreateSparePartInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const doc = await sparePartRepository.create({
			...data,
			purchasePrice: data.purchasePrice ?? 0,
			salePrice: data.salePrice ?? 0,
			stockQty: data.stockQty ?? 0,
			minimumStock: data.minimumStock ?? 0,
		});
		const id = String((doc as { _id: unknown })._id);
		await this.logCreate(id, doc as Record<string, unknown>, ctx);
		return this.serialize(doc as Record<string, unknown>);
	}

	async update(data: UpdateSparePartInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const { id, ...payload } = data;
		const existing = this.ensureFound(await sparePartRepository.findById(id));
		const existingDoc = existing as Record<string, unknown>;
		const updated = this.ensureFound(
			await sparePartRepository.updateById(id, payload)
		);
		const updatedDoc = updated as Record<string, unknown>;

		if (
			payload.purchasePrice !== undefined &&
			Number(payload.purchasePrice) !== Number(existingDoc.purchasePrice ?? 0)
		) {
			await SparePartPriceHistoryModel.create({
				sparePartId: id,
				supplierId: payload.supplierId ?? existingDoc.supplierId,
				oldPrice: Number(existingDoc.purchasePrice ?? 0),
				newPrice: Number(payload.purchasePrice),
			});
		}

		await this.logUpdate(id, existingDoc, updatedDoc, ctx);
		return this.serialize(updatedDoc);
	}

	async remove(id: string, ctx?: { userId?: string }) {
		await this.ensureDb();
		const existing = this.ensureFound(await sparePartRepository.findById(id));
		await sparePartRepository.deleteById(id);
		await this.logDelete(id, existing as Record<string, unknown>, ctx);
		return { id };
	}

	async adjustStock(
		id: string,
		quantity: number,
		ctx?: { userId?: string }
	) {
		await this.ensureDb();
		const existing = this.ensureFound(
			await sparePartRepository.findById(id)
		) as Record<string, unknown>;
		const currentStock = Number(existing.stockQty ?? 0);
		const updated = this.ensureFound(
			await sparePartRepository.updateById(id, {
				stockQty: Math.max(0, currentStock + quantity),
			})
		);
		await this.logUpdate(
			id,
			existing,
			updated as Record<string, unknown>,
			ctx
		);
		return this.serialize(updated as Record<string, unknown>);
	}

	async listCategories() {
		await this.ensureDb();
		const result = await sparePartCategoryRepository.search({
			limit: 100,
			page: 1,
		});
		return this.serializeList(result.data as Record<string, unknown>[]);
	}

	async listPriceHistory(sparePartId: string) {
		await this.ensureDb();
		this.ensureFound(await sparePartRepository.findById(sparePartId));
		const entries = await SparePartPriceHistoryModel.find({ sparePartId })
			.sort({ updatedAt: -1 })
			.limit(50)
			.lean()
			.exec();
		return this.serializeList(entries as Record<string, unknown>[]);
	}
}

export const sparePartService = new SparePartService();
