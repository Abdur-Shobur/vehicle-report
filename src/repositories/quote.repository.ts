import { QuoteModel } from '@/lib/db';
import { BaseRepository } from '@/lib/api/pagination';

export class QuoteRepository extends BaseRepository<unknown> {
	constructor() {
		super(QuoteModel);
	}
}

export const quoteRepository = new QuoteRepository();
