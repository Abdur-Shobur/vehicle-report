import { CustomerModel } from '@/lib/db';
import { BaseRepository } from '@/lib/api/pagination';

export class CustomerRepository extends BaseRepository<unknown> {
	constructor() {
		super(CustomerModel);
	}
}

export const customerRepository = new CustomerRepository();
