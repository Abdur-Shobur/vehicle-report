import { WorkOrderModel } from '@/lib/db';
import { BaseRepository } from '@/lib/api/pagination';

export class WorkOrderRepository extends BaseRepository<unknown> {
	constructor() {
		super(WorkOrderModel);
	}
}

export const workOrderRepository = new WorkOrderRepository();
