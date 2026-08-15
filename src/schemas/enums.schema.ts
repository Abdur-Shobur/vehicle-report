import { z } from 'zod';
import {
	DOCUMENT_TYPES,
	INSURANCE_STATUSES,
	PHOTO_CATEGORIES,
	QUOTE_ITEM_TYPES,
	QUOTE_STATUSES,
	ROLES,
	USER_STATUSES,
	WORK_ORDER_STATUSES,
	WORK_TYPES,
} from '@/constants';

export const roleNameSchema = z.enum([
	ROLES.ADMIN,
	ROLES.OFFICE_MANAGER,
	ROLES.WAREHOUSE_MANAGER,
	ROLES.OPERATOR,
]);

export const quoteStatusSchema = z.enum(QUOTE_STATUSES);
export const quoteItemTypeSchema = z.enum(QUOTE_ITEM_TYPES);
export const workOrderStatusSchema = z.enum(WORK_ORDER_STATUSES);
export const workTypeSchema = z.enum(WORK_TYPES);
export const photoCategorySchema = z.enum(PHOTO_CATEGORIES);
export const documentTypeSchema = z.enum(DOCUMENT_TYPES);
export const insuranceStatusSchema = z.enum(INSURANCE_STATUSES);
export const userStatusSchema = z.enum(USER_STATUSES);
