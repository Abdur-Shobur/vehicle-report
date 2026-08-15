import { VehicleModel } from '@/lib/db';
import { BaseRepository } from '@/lib/api/pagination';

export class VehicleRepository extends BaseRepository<unknown> {
	constructor() {
		super(VehicleModel);
	}
}

export const vehicleRepository = new VehicleRepository();
