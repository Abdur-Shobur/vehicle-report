import type {
	CreateSupplierInput,
	SearchSupplierInput,
	UpdateSupplierInput,
} from '@/schemas/supplier.schema';
import { supplierRepository } from '@/repositories/supplier.repository';
import { BaseService } from './base.service';
import { buildTextSearchFilter } from './utils';

class SupplierService extends BaseService<unknown> {
	constructor() {
		super(supplierRepository, 'Supplier', 'Supplier');
	}

	async list(query: SearchSupplierInput) {
		await this.ensureDb();
		const textFilter = buildTextSearchFilter(query.search, [
			'companyName',
			'contactPerson',
			'phone',
			'email',
		]);
		return this.searchWithFilter(query, textFilter ?? {});
	}

	async getById(id: string) {
		await this.ensureDb();
		return this.serialize(
			this.ensureFound(await supplierRepository.findById(id)) as Record<
				string,
				unknown
			>
		);
	}

	async create(data: CreateSupplierInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const doc = await supplierRepository.create(data);
		const id = String((doc as { _id: unknown })._id);
		await this.logCreate(id, doc as Record<string, unknown>, ctx);
		return this.serialize(doc as Record<string, unknown>);
	}

	async update(data: UpdateSupplierInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const { id, ...payload } = data;
		const existing = this.ensureFound(await supplierRepository.findById(id));
		const updated = this.ensureFound(
			await supplierRepository.updateById(id, payload)
		);
		await this.logUpdate(
			id,
			existing as Record<string, unknown>,
			updated as Record<string, unknown>,
			ctx
		);
		return this.serialize(updated as Record<string, unknown>);
	}

	async remove(id: string, ctx?: { userId?: string }) {
		await this.ensureDb();
		const existing = this.ensureFound(await supplierRepository.findById(id));
		await supplierRepository.deleteById(id);
		await this.logDelete(id, existing as Record<string, unknown>, ctx);
		return { id };
	}
}

export const supplierService = new SupplierService();
