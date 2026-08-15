# CUSTOMER

| Field         | Type     | Required |
| ------------- | -------- | -------- |
| id            | ObjectId | Yes      |
| customerCode  | String   | Yes      |
| companyName   | String   | Yes      |
| contactPerson | String   | No       |
| phone         | String   | Yes      |
| email         | String   | No       |
| address       | String   | No       |
| city          | String   | No       |
| notes         | Text     | No       |
| createdAt     | DateTime | Yes      |
| updatedAt     | DateTime | Yes      |

---

# VEHICLE

| Field         | Type     |
| ------------- | -------- |
| id            | ObjectId |
| customerId    | ObjectId |
| plateNumber   | String   |
| chassisNumber | String   |
| brand         | String   |
| model         | String   |
| year          | Number   |
| color         | String   |
| notes         | Text     |

---

# QUOTE

| Field          | Type     |
| -------------- | -------- |
| id             | ObjectId |
| quoteNumber    | String   |
| revisionNumber | String   |
| customerId     | ObjectId |
| vehicleId      | ObjectId |
| status         | Enum     |
| subtotal       | Decimal  |
| taxAmount      | Decimal  |
| totalAmount    | Decimal  |
| notes          | Text     |
| createdAt      | DateTime |

### Status

```text
DRAFT
SENT
APPROVED
REJECTED
```

---

# QUOTE ITEM

| Field       | Type     |
| ----------- | -------- |
| id          | ObjectId |
| quoteId     | ObjectId |
| itemType    | Enum     |
| itemCode    | String   |
| description | String   |
| quantity    | Number   |
| unitPrice   | Decimal  |
| totalPrice  | Decimal  |

### Item Types

```text
SPARE_PART
MATERIAL
LABOR
SERVICE
```

---

# WORK ORDER

| Field             | Type     |
| ----------------- | -------- |
| id                | ObjectId |
| workOrderNumber   | String   |
| customerId        | ObjectId |
| vehicleId         | ObjectId |
| quoteId           | ObjectId |
| responsibleUserId | ObjectId |
| workType          | Enum     |
| status            | Enum     |
| openDate          | Date     |
| closeDate         | Date     |
| notes             | Text     |

### Work Types

```text
REPAIR
OUTFITTING
INSPECTION
INSURANCE
```

### Status

```text
OPEN
IN_PROGRESS
AWAITING_MATERIAL
COMPLETED
CLOSED
```

---

# WORK ORDER MATERIALS

| Field         | Type     |
| ------------- | -------- |
| id            | ObjectId |
| workOrderId   | ObjectId |
| sparePartId   | ObjectId |
| quantity      | Number   |
| purchasePrice | Decimal  |
| salePrice     | Decimal  |
| supplierId    | ObjectId |

---

# LABOR ENTRY

| Field       | Type     |
| ----------- | -------- |
| id          | ObjectId |
| workOrderId | ObjectId |
| employeeId  | ObjectId |
| workDate    | Date     |
| hours       | Decimal  |
| activity    | String   |
| notes       | Text     |

---

# PHOTO

| Field       | Type     |
| ----------- | -------- |
| id          | ObjectId |
| customerId  | ObjectId |
| vehicleId   | ObjectId |
| workOrderId | ObjectId |
| category    | Enum     |
| fileUrl     | String   |
| uploadedBy  | ObjectId |
| uploadedAt  | DateTime |

### Categories

```text
BEFORE
DURING
AFTER
DELIVERY
```

---

# DRAWING

| Field        | Type     |
| ------------ | -------- |
| id           | ObjectId |
| customerId   | ObjectId |
| workOrderId  | ObjectId |
| drawingCode  | String   |
| drawingName  | String   |
| drawingImage | String   |
| drawingFile  | String   |
| drawingType  | String   |
| createdAt    | DateTime |

---

# SPARE PART

| Field         | Type     |
| ------------- | -------- |
| id            | ObjectId |
| itemCode      | String   |
| description   | String   |
| categoryId    | ObjectId |
| supplierId    | ObjectId |
| photo         | String   |
| purchasePrice | Decimal  |
| salePrice     | Decimal  |
| stockQty      | Number   |
| minimumStock  | Number   |
| createdAt     | DateTime |

---

# SPARE PART PRICE HISTORY

| Field       | Type     |
| ----------- | -------- |
| id          | ObjectId |
| sparePartId | ObjectId |
| oldPrice    | Decimal  |
| newPrice    | Decimal  |
| supplierId  | ObjectId |
| updatedAt   | DateTime |

---

# SUPPLIER

| Field         | Type     |
| ------------- | -------- |
| id            | ObjectId |
| companyName   | String   |
| contactPerson | String   |
| phone         | String   |
| email         | String   |
| address       | String   |
| notes         | Text     |

---

# DOCUMENT

| Field        | Type     |
| ------------ | -------- |
| id           | ObjectId |
| customerId   | ObjectId |
| vehicleId    | ObjectId |
| workOrderId  | ObjectId |
| documentType | Enum     |
| documentName | String   |
| fileUrl      | String   |
| uploadedAt   | DateTime |

### Document Types

```text
VEHICLE_BOOKLET
INSURANCE
CERTIFICATION
SIGNED_QUOTE
DELIVERY_NOTE
INSPECTION
```

---

# INSURANCE CLAIM

| Field            | Type     |
| ---------------- | -------- |
| id               | ObjectId |
| claimNumber      | String   |
| insuranceCompany | String   |
| adjusterName     | String   |
| customerId       | ObjectId |
| vehicleId        | ObjectId |
| workOrderId      | ObjectId |
| status           | Enum     |
| notes            | Text     |

### Status

```text
OPEN
UNDER_REVIEW
APPROVED
REJECTED
CLOSED
```

---

# USER

| Field        | Type     |
| ------------ | -------- |
| id           | ObjectId |
| fullName     | String   |
| email        | String   |
| phone        | String   |
| passwordHash | String   |
| roleId       | ObjectId |
| status       | Enum     |

### Status

```text
ACTIVE
INACTIVE
SUSPENDED
```

---

# ROLE

| Field       | Type     |
| ----------- | -------- |
| id          | ObjectId |
| roleName    | String   |
| description | String   |

Examples:

```text
ADMIN
OFFICE_MANAGER
WAREHOUSE_MANAGER
OPERATOR
```

---

# ACTIVITY LOG (Very Important)

সব Action Track করার জন্য।

| Field      | Type     |
| ---------- | -------- |
| id         | ObjectId |
| module     | String   |
| action     | String   |
| userId     | ObjectId |
| entityId   | ObjectId |
| entityType | String   |
| oldData    | JSON     |
| newData    | JSON     |
| createdAt  | DateTime |

---

# MongoDB Collections

```text
users
roles

customers
vehicles

quotes
quote_items

work_orders
work_order_materials

labor_entries

photos
drawings

documents

spare_parts
spare_part_categories
spare_part_price_history

suppliers

insurance_claims

activity_logs
```
