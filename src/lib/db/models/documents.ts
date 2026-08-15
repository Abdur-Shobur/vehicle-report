import type { Types } from 'mongoose';
import type { AuditFields, ID } from '@/types';

type RefId = Types.ObjectId;

/** Maps domain `ID` string fields to MongoDB ObjectId refs on documents. */
export type MongoDocument<T extends { _id: ID }> = Omit<
	T,
	'_id' | keyof AuditFields
> & {
	_id: RefId;
	createdBy?: RefId;
	updatedBy?: RefId;
} & {
	[K in keyof T]: T[K] extends ID
		? RefId
		: T[K] extends ID | undefined
			? RefId | undefined
			: T[K];
};

export type { RefId };

import type {
	ActivityLog,
	Customer,
	Document,
	Drawing,
	InsuranceClaim,
	LaborEntry,
	Photo,
	Quote,
	QuoteItem,
	Role,
	SparePart,
	SparePartCategory,
	SparePartPriceHistory,
	Supplier,
	User,
	Vehicle,
	WorkOrder,
	WorkOrderMaterial,
} from '@/types';

export type RoleDocument = MongoDocument<Role>;
export type UserDocument = MongoDocument<User>;
export type CustomerDocument = MongoDocument<Customer>;
export type VehicleDocument = MongoDocument<Vehicle>;
export type QuoteDocument = MongoDocument<Quote>;
export type QuoteItemDocument = MongoDocument<QuoteItem>;
export type WorkOrderDocument = MongoDocument<WorkOrder>;
export type WorkOrderMaterialDocument = MongoDocument<WorkOrderMaterial>;
export type LaborEntryDocument = MongoDocument<LaborEntry>;
export type PhotoDocument = MongoDocument<Photo>;
export type DrawingDocument = MongoDocument<Drawing>;
export type DocumentRecord = MongoDocument<Document>;
export type SparePartCategoryDocument = MongoDocument<SparePartCategory>;
export type SupplierDocument = MongoDocument<Supplier>;
export type SparePartDocument = MongoDocument<SparePart>;
export type SparePartPriceHistoryDocument = MongoDocument<SparePartPriceHistory>;
export type InsuranceClaimDocument = MongoDocument<InsuranceClaim>;
export type ActivityLogDocument = MongoDocument<ActivityLog>;
