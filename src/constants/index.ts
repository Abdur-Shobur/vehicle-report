export const ROLES = {
	ADMIN: 'ADMIN',
	OFFICE_MANAGER: 'OFFICE_MANAGER',
	WAREHOUSE_MANAGER: 'WAREHOUSE_MANAGER',
	OPERATOR: 'OPERATOR',
} as const;

export const QUOTE_STATUSES = [
	'DRAFT',
	'SENT',
	'APPROVED',
	'REJECTED',
] as const;

export const WORK_ORDER_STATUSES = [
	'OPEN',
	'IN_PROGRESS',
	'AWAITING_MATERIAL',
	'COMPLETED',
	'CLOSED',
] as const;

export const WORK_TYPES = [
	'REPAIR',
	'OUTFITTING',
	'INSPECTION',
	'INSURANCE',
] as const;

export const QUOTE_ITEM_TYPES = [
	'SPARE_PART',
	'MATERIAL',
	'LABOR',
	'SERVICE',
] as const;

export const PHOTO_CATEGORIES = [
	'BEFORE',
	'DURING',
	'AFTER',
	'DELIVERY',
] as const;

export const DOCUMENT_TYPES = [
	'VEHICLE_BOOKLET',
	'INSURANCE',
	'CERTIFICATION',
	'SIGNED_QUOTE',
	'DELIVERY_NOTE',
	'INSPECTION',
] as const;

export const INSURANCE_STATUSES = [
	'OPEN',
	'UNDER_REVIEW',
	'APPROVED',
	'REJECTED',
	'CLOSED',
] as const;

export const USER_STATUSES = ['ACTIVE', 'INACTIVE', 'SUSPENDED'] as const;

export const PERMISSION_ACTIONS = [
	'VIEW',
	'CREATE',
	'UPDATE',
	'DELETE',
	'EXPORT',
] as const;

export const ACTIVITY_ACTIONS = {
	CREATE: 'CREATE',
	UPDATE: 'UPDATE',
	DELETE: 'DELETE',
	STATUS_CHANGE: 'STATUS_CHANGE',
} as const;

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 100;
