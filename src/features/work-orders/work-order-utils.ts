import { WORK_ORDER_STATUSES, WORK_TYPES } from '@/constants';
import type { CreateWorkOrderInput } from '@/schemas/work-order.schema';
import type {
	LaborEntry,
	WorkOrder,
	WorkOrderMaterial,
	WorkOrderStatus,
	WorkType,
} from '@/types';

export type WorkOrderWithDetails = WorkOrder & {
	materials?: WorkOrderMaterial[];
	laborEntries?: LaborEntry[];
};

export const workOrderStatusLabels: Record<WorkOrderStatus, string> = {
	OPEN: 'Open',
	IN_PROGRESS: 'In Progress',
	AWAITING_MATERIAL: 'Awaiting Material',
	COMPLETED: 'Completed',
	CLOSED: 'Closed',
};

export const workOrderStatusStyles: Record<WorkOrderStatus, string> = {
	OPEN: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
	IN_PROGRESS: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
	AWAITING_MATERIAL:
		'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
	COMPLETED: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
	CLOSED: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
};

export const workTypeLabels: Record<WorkType, string> = {
	REPAIR: 'Repair',
	OUTFITTING: 'Outfitting',
	INSPECTION: 'Inspection',
	INSURANCE: 'Insurance',
};

export const defaultWorkOrderFormValues: CreateWorkOrderInput = {
	customerId: '',
	vehicleId: undefined,
	quoteId: undefined,
	responsibleUserId: undefined,
	workType: 'REPAIR',
	notes: '',
};

export const workOrderStatusOptions = WORK_ORDER_STATUSES.map((status) => ({
	value: status,
	label: workOrderStatusLabels[status],
}));

export const workTypeOptions = WORK_TYPES.map((type) => ({
	value: type,
	label: workTypeLabels[type],
}));

export function calculateMaterialsTotal(materials: WorkOrderMaterial[] = []) {
	return materials.reduce(
		(sum, item) => sum + item.quantity * item.salePrice,
		0
	);
}

export function calculateLaborHours(laborEntries: LaborEntry[] = []) {
	return laborEntries.reduce((sum, entry) => sum + entry.hours, 0);
}
