## Common Types

```ts
export type ID = string;

export type Timestamp = {
	createdAt: Date;
	updatedAt: Date;
};
```

---

# Customer

```ts
export type Customer = {
	_id: ID;
	customerCode: string;

	companyName: string;
	contactPerson?: string;

	phone: string;
	email?: string;

	address?: string;
	city?: string;

	notes?: string;
} & Timestamp;
```

---

# Vehicle

```ts
export type Vehicle = {
	_id: ID;

	customerId: ID;

	plateNumber: string;
	chassisNumber: string;

	brand?: string;
	model?: string;
	year?: number;

	color?: string;
	notes?: string;
} & Timestamp;
```

---

# Quote

```ts
export type QuoteStatus = 'DRAFT' | 'SENT' | 'APPROVED' | 'REJECTED';

export type Quote = {
	_id: ID;

	quoteNumber: string;
	revisionNumber: string;

	customerId: ID;
	vehicleId?: ID;

	status: QuoteStatus;

	subtotal: number;
	taxAmount: number;
	totalAmount: number;

	notes?: string;
} & Timestamp;
```

---

# Quote Item

```ts
export type QuoteItemType = 'SPARE_PART' | 'MATERIAL' | 'LABOR' | 'SERVICE';

export type QuoteItem = {
	_id: ID;

	quoteId: ID;

	itemType: QuoteItemType;

	itemCode?: string;

	description: string;

	quantity: number;
	unitPrice: number;
	totalPrice: number;
};
```

---

# Work Order

```ts
export type WorkType = 'REPAIR' | 'OUTFITTING' | 'INSPECTION' | 'INSURANCE';

export type WorkOrderStatus =
	| 'OPEN'
	| 'IN_PROGRESS'
	| 'AWAITING_MATERIAL'
	| 'COMPLETED'
	| 'CLOSED';

export type WorkOrder = {
	_id: ID;

	workOrderNumber: string;

	customerId: ID;
	vehicleId?: ID;
	quoteId?: ID;

	responsibleUserId?: ID;

	workType: WorkType;

	status: WorkOrderStatus;

	openDate: Date;
	closeDate?: Date;

	notes?: string;
} & Timestamp;
```

---

# Work Order Material

```ts
export type WorkOrderMaterial = {
	_id: ID;

	workOrderId: ID;

	sparePartId: ID;
	supplierId?: ID;

	quantity: number;

	purchasePrice: number;
	salePrice: number;
};
```

---

# Labor Entry

```ts
export type LaborEntry = {
	_id: ID;

	workOrderId: ID;
	employeeId: ID;

	workDate: Date;

	hours: number;

	activity: string;
	notes?: string;
} & Timestamp;
```

---

# Photo

```ts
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
```

---

# Drawing

```ts
export type Drawing = {
	_id: ID;

	customerId?: ID;
	workOrderId?: ID;

	drawingCode: string;
	drawingName: string;

	drawingImage?: string;
	drawingFile: string;

	drawingType?: string;
} & Timestamp;
```

---

# Spare Part

```ts
export type SparePart = {
	_id: ID;

	itemCode: string;

	description: string;

	categoryId?: ID;
	supplierId?: ID;

	photo?: string;

	purchasePrice: number;
	salePrice: number;

	stockQty: number;
	minimumStock: number;
} & Timestamp;
```

---

# Spare Part Category

```ts
export type SparePartCategory = {
	_id: ID;

	name: string;
	description?: string;
} & Timestamp;
```

---

# Price History

```ts
export type SparePartPriceHistory = {
	_id: ID;

	sparePartId: ID;
	supplierId?: ID;

	oldPrice: number;
	newPrice: number;

	updatedAt: Date;
};
```

---

# Supplier

```ts
export type Supplier = {
	_id: ID;

	companyName: string;

	contactPerson?: string;

	phone?: string;
	email?: string;

	address?: string;

	notes?: string;
} & Timestamp;
```

---

# Document

```ts
export type DocumentType =
	| 'VEHICLE_BOOKLET'
	| 'INSURANCE'
	| 'CERTIFICATION'
	| 'SIGNED_QUOTE'
	| 'DELIVERY_NOTE'
	| 'INSPECTION';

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
```

---

# Insurance Claim

```ts
export type InsuranceStatus =
	| 'OPEN'
	| 'UNDER_REVIEW'
	| 'APPROVED'
	| 'REJECTED'
	| 'CLOSED';

export type InsuranceClaim = {
	_id: ID;

	claimNumber: string;

	insuranceCompany: string;
	adjusterName?: string;

	customerId: ID;
	vehicleId?: ID;
	workOrderId?: ID;

	status: InsuranceStatus;

	notes?: string;
} & Timestamp;
```

---

# Role

```ts
export type RoleName =
	| 'ADMIN'
	| 'OFFICE_MANAGER'
	| 'WAREHOUSE_MANAGER'
	| 'OPERATOR';

export type Role = {
	_id: ID;

	roleName: RoleName;

	description?: string;
} & Timestamp;
```

---

# User

```ts
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export type User = {
	_id: ID;

	fullName: string;

	email: string;
	phone?: string;

	passwordHash: string;

	roleId: ID;

	status: UserStatus;
} & Timestamp;
```

---

# Activity Log

```ts
export type ActivityLog = {
	_id: ID;

	module: string;
	action: string;

	userId: ID;

	entityId: ID;
	entityType: string;

	oldData?: Record<string, any>;
	newData?: Record<string, any>;

	createdAt: Date;
};
```

---

# Dashboard Types

```ts
export type DashboardStats = {
	openWorkOrders: number;
	pendingQuotes: number;

	expectedRevenue: number;

	totalWorkedHours: number;

	activeCustomers: number;

	uploadedPhotos: number;
};
```

### Folder Structure

```text
src/types/

customer.types.ts
vehicle.types.ts
quote.types.ts
work-order.types.ts
warehouse.types.ts
supplier.types.ts
document.types.ts
insurance.types.ts
user.types.ts
dashboard.types.ts

index.ts
```

Redux Toolkit Slice, MongoDB Schema, Zod Validation, React Hook Form and Next.js API Route- types will be reuse
