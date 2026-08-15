import type {
	CreateCustomerInput,
	SearchCustomerInput,
	UpdateCustomerInput,
} from '@/schemas/customer.schema';
import { customerRepository } from '@/repositories/customer.repository';
import { BaseService } from './base.service';
import { buildTextSearchFilter } from './utils';

class CustomerService extends BaseService<unknown> {
	constructor() {
		super(customerRepository, 'Customer', 'Customer');
	}

	async list(query: SearchCustomerInput) {
		await this.ensureDb();
		const filter: Record<string, unknown> = {};
		if (query.city) filter.city = query.city;

		const textFilter = buildTextSearchFilter(query.search, [
			'companyName',
			'customerCode',
			'phone',
			'contactPerson',
			'email',
		]);
		if (textFilter) Object.assign(filter, textFilter);

		return this.searchWithFilter(query, filter);
	}

	async getById(id: string) {
		await this.ensureDb();
		const doc = this.ensureFound(await customerRepository.findById(id));
		return this.serialize(doc as Record<string, unknown>);
	}

	async create(data: CreateCustomerInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const doc = await customerRepository.create(data);
		const id = String((doc as { _id: unknown })._id);
		await this.logCreate(id, doc as Record<string, unknown>, ctx);
		return this.serialize(doc as Record<string, unknown>);
	}

	async update(data: UpdateCustomerInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const { id, ...payload } = data;
		const existing = this.ensureFound(await customerRepository.findById(id));
		const updated = this.ensureFound(
			await customerRepository.updateById(id, payload)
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
		const existing = this.ensureFound(await customerRepository.findById(id));
		await customerRepository.deleteById(id);
		await this.logDelete(id, existing as Record<string, unknown>, ctx);
		return { id };
	}
}

export const customerService = new CustomerService();
