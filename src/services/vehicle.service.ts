import type {
	CreateVehicleInput,
	SearchVehicleInput,
	UpdateVehicleInput,
} from '@/schemas/vehicle.schema';
import { vehicleRepository } from '@/repositories/vehicle.repository';
import { BaseService } from './base.service';
import { buildTextSearchFilter } from './utils';

class VehicleService extends BaseService<unknown> {
	constructor() {
		super(vehicleRepository, 'Vehicle', 'Vehicle');
	}

	async list(query: SearchVehicleInput) {
		await this.ensureDb();
		const filter: Record<string, unknown> = {};
		if (query.customerId) filter.customerId = query.customerId;
		if (query.brand) filter.brand = query.brand;

		const textFilter = buildTextSearchFilter(query.search, [
			'plateNumber',
			'chassisNumber',
			'brand',
			'model',
		]);
		if (textFilter) Object.assign(filter, textFilter);

		return this.searchWithFilter(query, filter);
	}

	async getById(id: string) {
		await this.ensureDb();
		return this.serialize(
			this.ensureFound(await vehicleRepository.findById(id)) as Record<
				string,
				unknown
			>
		);
	}

	async create(data: CreateVehicleInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const doc = await vehicleRepository.create(data);
		const id = String((doc as { _id: unknown })._id);
		await this.logCreate(id, doc as Record<string, unknown>, ctx);
		return this.serialize(doc as Record<string, unknown>);
	}

	async update(data: UpdateVehicleInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const { id, ...payload } = data;
		const existing = this.ensureFound(await vehicleRepository.findById(id));
		const updated = this.ensureFound(
			await vehicleRepository.updateById(id, payload)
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
		const existing = this.ensureFound(await vehicleRepository.findById(id));
		await vehicleRepository.deleteById(id);
		await this.logDelete(id, existing as Record<string, unknown>, ctx);
		return { id };
	}
}

export const vehicleService = new VehicleService();
