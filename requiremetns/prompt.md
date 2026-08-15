```text
You are a Senior Full Stack Architect.

Create a production-ready ERP / Work Order Management System foundation.

Tech Stack:

- Next.js 15 App Router
- TypeScript
- MongoDB
- Mongoose
- Redux
- Redux Toolkit
- Redux Persist
- React Hook Form
- Zod
- Shadcn UI
- Radix UI
- Tailwind CSS
- Server Actions
- Next.js Route Handlers
- React Query (TanStack Query)
- Lucide Icons
- Sonner Toast
- UploadThing (for file uploads)
- Zustand only for UI state
- ESLint
- Prettier

Architecture Requirements:

Use Feature Based Architecture.

Example:

src/
 ├── app
 ├── components
 ├── features
 ├── lib
 ├── hooks
 ├── providers
 ├── services
 ├── store
 ├── types
 ├── schemas
 ├── constants
 ├── utils

Create scalable enterprise architecture.

========================================
AUTH MODULE
========================================

Create authentication foundation.

Roles:

- ADMIN
- OFFICE_MANAGER
- WAREHOUSE_MANAGER
- OPERATOR

Implement:

- Login
- Logout
- Protected Routes
- Role Based Access
- Permission Based Access

========================================
DATABASE DESIGN
========================================

Create Mongoose Schemas and Typescript Types for:

Customer
Vehicle
Quote
QuoteItem
WorkOrder
WorkOrderMaterial
LaborEntry
Photo
Drawing
Document
Supplier
SparePart
SparePartCategory
SparePartPriceHistory
InsuranceClaim
Role
User
ActivityLog

Use proper indexing.

Use timestamps.

Add audit fields.

========================================
VALIDATION
========================================

Create Zod schemas for:

Create
Update
Delete
Search

for every module.

========================================
REDUX TOOLKIT
========================================

Create Store Setup.

Create slices for:

auth
customer
vehicle
quote
workOrder
warehouse
supplier
document
dashboard

Use:

createSlice
createAsyncThunk

Include:

loading
error
pagination
filters

========================================
API ARCHITECTURE
========================================

Create Route Handlers.

Example:

/api/customers
/api/customers/[id]

/api/quotes
/api/work-orders
/api/spare-parts

Use repository pattern.

Use service layer.

Use response wrapper.

Example:

{
 success: true,
 message: "",
 data: {}
}

========================================
FORM ARCHITECTURE
========================================

Create reusable form system.

React Hook Form + Zod.

Reusable Components:

FormInput
FormTextarea
FormSelect
FormDatePicker
FormFileUpload
FormCheckbox

========================================
TABLE SYSTEM
========================================

Create reusable data table using:

TanStack Table

Features:

- Sorting
- Filtering
- Search
- Pagination
- Column Visibility
- Export CSV

========================================
LAYOUT SYSTEM
========================================

Create Admin Dashboard Layout.

Components:

Sidebar
Topbar
Breadcrumb
PageHeader
StatsCard
DataTable
EmptyState
LoadingState

========================================
DASHBOARD MODULE
========================================

Dashboard widgets:

Open Work Orders
Pending Quotes
Revenue
Active Customers
Recent Activities
Recent Photos

========================================
CUSTOMER MODULE
========================================

Pages:

Customers List
Customer Details
Create Customer
Edit Customer

Features:

Search
Pagination
History Timeline

========================================
QUOTE MODULE
========================================

Pages:

Quote List
Create Quote
Edit Quote
Quote Details

Features:

Auto Numbering
Revision System

Statuses:

DRAFT
SENT
APPROVED
REJECTED

========================================
WORK ORDER MODULE
========================================

Pages:

Work Order List
Work Order Details
Create Work Order

Statuses:

OPEN
IN_PROGRESS
AWAITING_MATERIAL
COMPLETED
CLOSED

Features:

Materials
Labor Entries
Timeline
Documents
Photos

========================================
WAREHOUSE MODULE
========================================

Features:

Spare Parts
Categories
Suppliers
Price History

Import Excel Support

========================================
DOCUMENT MODULE
========================================

Features:

Upload
Preview
Download

========================================
PHOTO MODULE
========================================

Categories:

BEFORE
DURING
AFTER
DELIVERY

========================================
ACTIVITY LOG
========================================

Track all:

Create
Update
Delete
Status Change

Store before and after values.

========================================
CODE QUALITY
========================================

Generate:

- Folder structure
- Types
- Schemas
- Mongoose Models
- Redux Store
- API Handlers
- Service Layer
- Repository Layer
- Reusable Components

Use best practices.

No demo code.

Generate real project structure and starter implementation.

Start by generating:
1. Folder Structure
2. Project Architecture
3. Shared Types
4. Database Models
5. Store Configuration
6. API Architecture

Do not generate everything at once.
Generate module by module.
```

### Cursor-

1. `Generate complete folder structure`
2. `Generate mongoose models`
3. `Generate zod schemas`
4. `Generate redux toolkit slices`
5. `Generate route handlers`
6. `Generate customer module`
7. `Generate quote module`
8. `Generate work order module`
9. `Generate warehouse module`
10. `Generate dashboard`
