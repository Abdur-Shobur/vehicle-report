import { SupplierModel } from '@/lib/db';
import { BaseRepository } from '@/lib/api/pagination';

export class SupplierRepository extends BaseRepository<unknown> {
	constructor() {
		super(SupplierModel);
	}
}

export const supplierRepository = new SupplierRepository();
