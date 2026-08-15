import type { ID } from './common.types';

export type DocumentType =
	| 'VEHICLE_BOOKLET'
	| 'INSURANCE'
	| 'CERTIFICATION'
	| 'SIGNED_QUOTE'
	| 'DELIVERY_NOTE'
	| 'INSPECTION';

export type PhotoCategory = 'BEFORE' | 'DURING' | 'AFTER' | 'DELIVERY';

export type Photo = {
	_id: ID;
	customerId?: ID;
	vehicleId?: ID;
	workOrderId?: ID;
	category: PhotoCategory;
	fileUrl: string;
	uploadedBy: ID;
	uploadedAt: Date;
};

export type Drawing = {
	_id: ID;
	customerId?: ID;
	workOrderId?: ID;
	drawingCode: string;
	drawingName: string;
	drawingImage?: string;
	drawingFile: string;
	drawingType?: string;
	createdAt: Date;
	updatedAt: Date;
};

export type Document = {
	_id: ID;
	customerId?: ID;
	vehicleId?: ID;
	workOrderId?: ID;
	documentType: DocumentType;
	documentName: string;
	fileUrl: string;
	uploadedAt: Date;
};
