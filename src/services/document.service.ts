import type {
	CreateDocumentInput,
	SearchDocumentInput,
} from '@/schemas/document.schema';
import { documentRepository } from '@/repositories/document.repository';
import { BaseService } from './base.service';
import { buildTextSearchFilter } from './utils';

class DocumentService extends BaseService<unknown> {
	constructor() {
		super(documentRepository, 'Document', 'Document');
	}

	async list(query: SearchDocumentInput) {
		await this.ensureDb();
		const filter: Record<string, unknown> = {};
		if (query.customerId) filter.customerId = query.customerId;
		if (query.vehicleId) filter.vehicleId = query.vehicleId;
		if (query.workOrderId) filter.workOrderId = query.workOrderId;
		if (query.documentType) filter.documentType = query.documentType;

		const textFilter = buildTextSearchFilter(query.search, ['documentName']);
		if (textFilter) Object.assign(filter, textFilter);

		return this.searchWithFilter(query, filter);
	}

	async getById(id: string) {
		await this.ensureDb();
		return this.serialize(
			this.ensureFound(await documentRepository.findById(id)) as Record<
				string,
				unknown
			>
		);
	}

	async create(data: CreateDocumentInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const doc = await documentRepository.create({
			...data,
			uploadedAt: new Date(),
		});
		const id = String((doc as { _id: unknown })._id);
		await this.logCreate(id, doc as Record<string, unknown>, ctx);
		return this.serialize(doc as Record<string, unknown>);
	}

	async update(
		id: string,
		data: Partial<CreateDocumentInput>,
		ctx?: { userId?: string }
	) {
		await this.ensureDb();
		const existing = this.ensureFound(await documentRepository.findById(id));
		const updated = this.ensureFound(
			await documentRepository.updateById(id, data)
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
		const existing = this.ensureFound(await documentRepository.findById(id));
		await documentRepository.deleteById(id);
		await this.logDelete(id, existing as Record<string, unknown>, ctx);
		return { id };
	}
}

export const documentService = new DocumentService();
