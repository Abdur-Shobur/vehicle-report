import {
	LaborEntryModel,
	WorkOrderMaterialModel,
	WorkOrderModel,
} from '@/lib/db';
import type {
	CreateLaborEntryInput,
	CreateWorkOrderInput,
	SearchWorkOrderInput,
	UpdateWorkOrderInput,
} from '@/schemas/work-order.schema';
import type {
	LaborEntry,
	WorkOrderMaterial,
	WorkOrderStatus,
} from '@/types';
import { workOrderRepository } from '@/repositories/work-order.repository';
import { BaseService } from './base.service';
import { buildTextSearchFilter, generateSequentialNumber } from './utils';

type MongoDoc = Record<string, unknown>;

class WorkOrderService extends BaseService<unknown> {
	constructor() {
		super(workOrderRepository, 'WorkOrder', 'WorkOrder');
	}

	async list(query: SearchWorkOrderInput) {
		await this.ensureDb();
		const filter: Record<string, unknown> = {};
		if (query.customerId) filter.customerId = query.customerId;
		if (query.vehicleId) filter.vehicleId = query.vehicleId;
		if (query.quoteId) filter.quoteId = query.quoteId;
		if (query.responsibleUserId) filter.responsibleUserId = query.responsibleUserId;
		if (query.status) filter.status = query.status;
		if (query.workType) filter.workType = query.workType;

		const textFilter = buildTextSearchFilter(query.search, [
			'workOrderNumber',
			'notes',
		]);
		if (textFilter) Object.assign(filter, textFilter);

		return this.searchWithFilter(query, filter);
	}

	async getById(id: string) {
		await this.ensureDb();
		const workOrder = this.ensureFound(
			await workOrderRepository.findById(id)
		) as MongoDoc;

		const [materials, laborEntries] = await Promise.all([
			WorkOrderMaterialModel.find({ workOrderId: id }).lean().exec(),
			LaborEntryModel.find({ workOrderId: id }).sort({ workDate: -1 }).lean().exec(),
		]);

		return {
			...this.serialize(workOrder),
			materials: this.serializeList(materials as MongoDoc[]) as WorkOrderMaterial[],
			laborEntries: this.serializeList(
				laborEntries as MongoDoc[]
			) as LaborEntry[],
		};
	}

	async create(data: CreateWorkOrderInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const workOrderNumber =
			data.workOrderNumber ??
			(await generateSequentialNumber('WO', () =>
				WorkOrderModel.countDocuments()
			));

		const doc = await workOrderRepository.create({
			...data,
			workOrderNumber,
			status: data.status ?? 'OPEN',
			openDate: data.openDate ?? new Date(),
		});

		const id = String((doc as { _id: unknown })._id);
		await this.logCreate(id, doc as MongoDoc, ctx);
		return this.getById(id);
	}

	async update(data: UpdateWorkOrderInput, ctx?: { userId?: string }) {
		await this.ensureDb();
		const { id, ...payload } = data;
		const existing = this.ensureFound(await workOrderRepository.findById(id));
		const updated = this.ensureFound(
			await workOrderRepository.updateById(id, payload)
		);
		await this.logUpdate(id, existing as MongoDoc, updated as MongoDoc, ctx);
		return this.getById(id);
	}

	async remove(id: string, ctx?: { userId?: string }) {
		await this.ensureDb();
		const existing = this.ensureFound(await workOrderRepository.findById(id));
		await WorkOrderMaterialModel.deleteMany({ workOrderId: id });
		await LaborEntryModel.deleteMany({ workOrderId: id });
		await workOrderRepository.deleteById(id);
		await this.logDelete(id, existing as MongoDoc, ctx);
		return { id };
	}

	async changeStatus(
		id: string,
		status: WorkOrderStatus,
		ctx?: { userId?: string }
	) {
		await this.ensureDb();
		const existing = this.ensureFound(await workOrderRepository.findById(id));
		const updated = this.ensureFound(
			await workOrderRepository.updateById(id, {
				status,
				...(status === 'CLOSED' || status === 'COMPLETED'
					? { closeDate: new Date() }
					: {}),
			})
		);
		await this.logStatusChange(
			id,
			existing as MongoDoc,
			updated as MongoDoc,
			ctx
		);
		return this.getById(id);
	}

	async addMaterial(
		workOrderId: string,
		data: Omit<CreateWorkOrderMaterialInput, 'workOrderId'>,
		ctx?: { userId?: string }
	) {
		await this.ensureDb();
		this.ensureFound(await workOrderRepository.findById(workOrderId));
		await WorkOrderMaterialModel.create({ ...data, workOrderId });
		await this.logUpdate(
			workOrderId,
			{},
			{ action: 'ADD_MATERIAL', ...data },
			ctx
		);
		return this.getById(workOrderId);
	}

	async removeMaterial(
		workOrderId: string,
		materialId: string,
		ctx?: { userId?: string }
	) {
		await this.ensureDb();
		const material = await WorkOrderMaterialModel.findOneAndDelete({
			_id: materialId,
			workOrderId,
		}).lean();
		if (!material) {
			this.ensureFound(null, 'Material not found');
		}
		await this.logUpdate(workOrderId, material as MongoDoc, {}, ctx);
		return this.getById(workOrderId);
	}

	async addLaborEntry(
		workOrderId: string,
		data: Omit<CreateLaborEntryInput, 'workOrderId'>,
		ctx?: { userId?: string }
	) {
		await this.ensureDb();
		this.ensureFound(await workOrderRepository.findById(workOrderId));
		await LaborEntryModel.create({ ...data, workOrderId });
		await this.logUpdate(
			workOrderId,
			{},
			{ action: 'ADD_LABOR', ...data },
			ctx
		);
		return this.getById(workOrderId);
	}

	async removeLaborEntry(
		workOrderId: string,
		laborId: string,
		ctx?: { userId?: string }
	) {
		await this.ensureDb();
		const entry = await LaborEntryModel.findOneAndDelete({
			_id: laborId,
			workOrderId,
		}).lean();
		if (!entry) {
			this.ensureFound(null, 'Labor entry not found');
		}
		await this.logUpdate(workOrderId, entry as MongoDoc, {}, ctx);
		return this.getById(workOrderId);
	}
}

type CreateWorkOrderMaterialInput = {
	workOrderId: string;
	sparePartId: string;
	supplierId?: string;
	quantity: number;
	purchasePrice: number;
	salePrice: number;
};

export const workOrderService = new WorkOrderService();
