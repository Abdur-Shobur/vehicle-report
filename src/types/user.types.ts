import type { AuditFields, ID, Timestamp } from './common.types';

export type RoleName =
	| 'ADMIN'
	| 'OFFICE_MANAGER'
	| 'WAREHOUSE_MANAGER'
	| 'OPERATOR';

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export type PermissionAction = 'VIEW' | 'CREATE' | 'UPDATE' | 'DELETE' | 'EXPORT';

export type Role = {
	_id: ID;
	roleName: RoleName;
	description?: string;
	permissions?: Record<string, PermissionAction[]>;
} & Timestamp;

export type User = {
	_id: ID;
	fullName: string;
	email: string;
	phone?: string;
	passwordHash: string;
	roleId: ID;
	status: UserStatus;
} & Timestamp &
	AuditFields;

export type ActivityLog = {
	_id: ID;
	module: string;
	action: string;
	userId: ID;
	entityId: ID;
	entityType: string;
	oldData?: Record<string, unknown>;
	newData?: Record<string, unknown>;
	createdAt: Date;
};
