import { SparePartModel, SparePartCategoryModel } from '@/lib/db';
import { BaseRepository } from '@/lib/api/pagination';

export class SparePartRepository extends BaseRepository<unknown> {
	constructor() {
		super(SparePartModel);
	}
}

export class SparePartCategoryRepository extends BaseRepository<unknown> {
	constructor() {
		super(SparePartCategoryModel);
	}
}

export const sparePartRepository = new SparePartRepository();
export const sparePartCategoryRepository = new SparePartCategoryRepository();
