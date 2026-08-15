import { QuoteItemModel, QuoteModel } from '@/lib/db';
import type {
	CreateQuoteInput,
	SearchQuoteInput,
	UpdateQuoteInput,
} from '@/schemas/quote.schema';
import type { QuoteItem } from '@/types';
import { quoteRepository } from '@/repositories/quote.repository';
import { BaseService } from './base.service';
import { buildTextSearchFilter, generateSequentialNumber } from './utils';

type QuoteItemDoc = Record<string, unknown>;

function normalizeItems(items: CreateQuoteInput['items'] = []) {
	return items.map((item) => {
		const totalPrice = item.quantity * item.unitPrice;
		return { ...item, totalPrice };
	});
}

function calculateTotals(
	items: ReturnType<typeof normalizeItems>,
	taxAmount = 0
) {
	const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
	return {
		subtotal,
		taxAmount,
		totalAmount: subtotal + taxAmount,
	};
}

class QuoteService extends BaseService<unknown> {
	constructor() {
		super(quoteRepository, 'Quote', 'Quote');
	}

	async list(query: SearchQuoteInput) {
		await this.ensureDb();
		const filter: Record<string, unknown> = {};
		if (query.customerId) filter.customerId = query.customerId;
		if (query.vehicleId) filter.vehicleId = query.vehicleId;
		if (query.status) filter.status = query.status;

		const textFilter = buildTextSearchFilter(query.search, [
			'quoteNumber',
			'notes',
		]);
		if (textFilter) Object.assign(filter, textFilter);

		return this.searchWithFilter(query, filter);
	}

	async getById(id: string) {
		await this.ensureDb();
		const quote = this.ensureFound(await quoteRepository.findById(id)) as Record<
			string,
			unknown
		>;
		const items = await QuoteItemModel.find({ quoteId: id }).lean().exec();

		return {
			...this.serialize(quote),
			items: this.serializeList(items as QuoteItemDoc[]) as QuoteItem[],
		};
	}

	async create(data: CreateQuoteInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const { items: rawItems, ...quoteData } = data;
		const items = normalizeItems(rawItems);
		const totals = calculateTotals(items, quoteData.taxAmount ?? 0);

		const quoteNumber =
			quoteData.quoteNumber ??
			(await generateSequentialNumber('QT', () => QuoteModel.countDocuments()));

		const doc = await quoteRepository.create({
			...quoteData,
			quoteNumber,
			revisionNumber: quoteData.revisionNumber ?? '1',
			status: quoteData.status ?? 'DRAFT',
			...totals,
		});

		const quoteId = String((doc as { _id: unknown })._id);

		if (items.length) {
			await QuoteItemModel.insertMany(
				items.map((item) => ({ ...item, quoteId }))
			);
		}

		await this.logCreate(quoteId, doc as Record<string, unknown>, ctx);
		return this.getById(quoteId);
	}

	async update(data: UpdateQuoteInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const { id, items: rawItems, ...payload } = data;
		const existing = this.ensureFound(await quoteRepository.findById(id));

		let updatePayload = { ...payload };
		if (rawItems) {
			const items = normalizeItems(rawItems);
			const totals = calculateTotals(items, payload.taxAmount ?? 0);
			updatePayload = { ...updatePayload, ...totals };

			await QuoteItemModel.deleteMany({ quoteId: id });
			if (items.length) {
				await QuoteItemModel.insertMany(
					items.map((item) => ({ ...item, quoteId: id }))
				);
			}
		}

		const updated = this.ensureFound(
			await quoteRepository.updateById(id, updatePayload)
		);

		await this.logUpdate(
			id,
			existing as Record<string, unknown>,
			updated as Record<string, unknown>,
			ctx
		);
		return this.getById(id);
	}

	async remove(id: string, ctx?: { userId?: string }) {
		await this.ensureDb();
		const existing = this.ensureFound(await quoteRepository.findById(id));
		await QuoteItemModel.deleteMany({ quoteId: id });
		await quoteRepository.deleteById(id);
		await this.logDelete(id, existing as Record<string, unknown>, ctx);
		return { id };
	}

	async approve(id: string, ctx?: { userId?: string }) {
		return this.changeStatus(id, 'APPROVED', ctx);
	}

	async markSent(id: string, ctx?: { userId?: string }) {
		return this.changeStatus(id, 'SENT', ctx);
	}

	async reject(id: string, notes?: string, ctx?: { userId?: string }) {
		await this.ensureDb();
		const existing = this.ensureFound(await quoteRepository.findById(id));
		const updated = this.ensureFound(
			await quoteRepository.updateById(id, {
				status: 'REJECTED',
				...(notes ? { notes } : {}),
			})
		);
		await this.logStatusChange(
			id,
			existing as Record<string, unknown>,
			updated as Record<string, unknown>,
			ctx
		);
		return this.getById(id);
	}

	private async changeStatus(
		id: string,
		status: 'APPROVED' | 'REJECTED' | 'SENT',
		ctx?: { userId?: string }
	) {
		await this.ensureDb();
		const existing = this.ensureFound(await quoteRepository.findById(id));
		const updated = this.ensureFound(
			await quoteRepository.updateById(id, { status })
		);
		await this.logStatusChange(
			id,
			existing as Record<string, unknown>,
			updated as Record<string, unknown>,
			ctx
		);
		return this.getById(id);
	}
}

export const quoteService = new QuoteService();
