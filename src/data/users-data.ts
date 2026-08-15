import type {
	AccessModule,
	DepartmentRecord,
	PermissionKey,
	SystemRole,
	User,
	UserRoleId,
} from '@/types/crm';

export const userRoleLabels: Record<UserRoleId, string> = {
	admin: 'Admin',
	manager: 'Manager',
	'sales-agent': 'Sales Agent',
	'support-agent': 'Support Agent',
	accountant: 'Accountant',
};

export const permissionDefinitions: {
	key: PermissionKey;
	label: string;
	group: string;
}[] = [
	{
		key: 'users.manage',
		label: 'Manage users & roles',
		group: 'Administration',
	},
	{ key: 'settings.manage', label: 'System settings', group: 'Administration' },
	{
		key: 'automation.manage',
		label: 'Workflow automation',
		group: 'Administration',
	},
	{ key: 'leads.read', label: 'View leads', group: 'CRM' },
	{ key: 'leads.write', label: 'Edit leads', group: 'CRM' },
	{ key: 'deals.manage', label: 'Manage deals & pipeline', group: 'CRM' },
	{ key: 'tickets.manage', label: 'Support tickets', group: 'Support' },
	{ key: 'invoices.read', label: 'View invoices & payments', group: 'Finance' },
	{ key: 'reports.view', label: 'Reports & analytics', group: 'Finance' },
];

const allPermissions = Object.fromEntries(
	permissionDefinitions.map((permission) => [permission.key, true])
) as Record<PermissionKey, boolean>;

const managerPermissions: Record<PermissionKey, boolean> = {
	'users.manage': false,
	'leads.read': true,
	'leads.write': true,
	'deals.manage': true,
	'tickets.manage': true,
	'invoices.read': true,
	'reports.view': true,
	'settings.manage': false,
	'automation.manage': true,
};

const salesPermissions: Record<PermissionKey, boolean> = {
	'users.manage': false,
	'leads.read': true,
	'leads.write': true,
	'deals.manage': true,
	'tickets.manage': false,
	'invoices.read': false,
	'reports.view': true,
	'settings.manage': false,
	'automation.manage': false,
};

const supportPermissions: Record<PermissionKey, boolean> = {
	'users.manage': false,
	'leads.read': true,
	'leads.write': false,
	'deals.manage': false,
	'tickets.manage': true,
	'invoices.read': false,
	'reports.view': false,
	'settings.manage': false,
	'automation.manage': false,
};

const accountantPermissions: Record<PermissionKey, boolean> = {
	'users.manage': false,
	'leads.read': true,
	'leads.write': false,
	'deals.manage': false,
	'tickets.manage': false,
	'invoices.read': true,
	'reports.view': true,
	'settings.manage': false,
	'automation.manage': false,
};

export const initialSystemRoles: SystemRole[] = [
	{
		id: 'admin',
		name: 'Admin',
		description: 'Full system access across all modules and settings.',
		userCount: 1,
		permissions: { ...allPermissions },
	},
	{
		id: 'manager',
		name: 'Manager',
		description: 'Team oversight with CRM, support, and reporting access.',
		userCount: 2,
		permissions: { ...managerPermissions },
	},
	{
		id: 'sales-agent',
		name: 'Sales Agent',
		description: 'Lead and pipeline management for sales teams.',
		userCount: 4,
		permissions: { ...salesPermissions },
	},
	{
		id: 'support-agent',
		name: 'Support Agent',
		description: 'Ticket handling and customer communication.',
		userCount: 3,
		permissions: { ...supportPermissions },
	},
	{
		id: 'accountant',
		name: 'Accountant',
		description: 'Billing, invoices, and financial reporting.',
		userCount: 2,
		permissions: { ...accountantPermissions },
	},
];

export const initialDepartments: DepartmentRecord[] = [
	{
		id: 'dept-sales',
		name: 'Sales',
		description: 'Revenue generation and customer acquisition.',
		headName: 'Sarah Chen',
		memberCount: 5,
	},
	{
		id: 'dept-support',
		name: 'Support',
		description: 'Customer success and ticket resolution.',
		headName: 'Mike Johnson',
		memberCount: 4,
	},
	{
		id: 'dept-finance',
		name: 'Finance',
		description: 'Billing, subscriptions, and compliance.',
		headName: 'Lisa Wong',
		memberCount: 2,
	},
	{
		id: 'dept-marketing',
		name: 'Marketing',
		description: 'Campaigns, brand, and lead nurturing.',
		headName: 'Emily Torres',
		memberCount: 3,
	},
	{
		id: 'dept-operations',
		name: 'Operations',
		description: 'Internal tools, automation, and IT.',
		headName: 'Admin User',
		memberCount: 2,
	},
];

export const initialUsers: User[] = [
	{
		id: 'user-1',
		name: 'Admin User',
		email: 'admin@db.com',
		role: 'admin',
		department: 'Operations',
		status: 'active',
		lastActive: '2025-06-02T17:00:00',
		phone: '+1 555-0100',
	},
	{
		id: 'user-2',
		name: 'Sarah Chen',
		email: 'sarah@db.com',
		role: 'manager',
		department: 'Sales',
		status: 'active',
		lastActive: '2025-06-02T10:00:00',
		phone: '+1 555-0101',
	},
	{
		id: 'user-3',
		name: 'John Doe',
		email: 'john@db.com',
		role: 'sales-agent',
		department: 'Sales',
		status: 'active',
		lastActive: '2025-06-02T09:30:00',
		managerId: 'user-2',
		phone: '+1 555-0102',
	},
	{
		id: 'user-4',
		name: 'Jane Smith',
		email: 'jane@db.com',
		role: 'sales-agent',
		department: 'Sales',
		status: 'active',
		lastActive: '2025-06-01T16:00:00',
		managerId: 'user-2',
	},
	{
		id: 'user-5',
		name: 'Mike Johnson',
		email: 'mike@db.com',
		role: 'manager',
		department: 'Support',
		status: 'active',
		lastActive: '2025-06-02T08:00:00',
	},
	{
		id: 'user-6',
		name: 'Anna Petrova',
		email: 'anna@db.com',
		role: 'support-agent',
		department: 'Support',
		status: 'active',
		lastActive: '2025-06-02T07:45:00',
		managerId: 'user-5',
	},
	{
		id: 'user-7',
		name: 'David Chen',
		email: 'david@db.com',
		role: 'support-agent',
		department: 'Support',
		status: 'inactive',
		lastActive: '2025-05-20T12:00:00',
		managerId: 'user-5',
	},
	{
		id: 'user-8',
		name: 'Lisa Wong',
		email: 'lisa@db.com',
		role: 'accountant',
		department: 'Finance',
		status: 'active',
		lastActive: '2025-06-02T11:00:00',
	},
	{
		id: 'user-9',
		name: 'Emily Torres',
		email: 'emily@db.com',
		role: 'manager',
		department: 'Marketing',
		status: 'active',
		lastActive: '2025-06-01T14:00:00',
	},
	{
		id: 'user-10',
		name: 'James Miller',
		email: 'james@db.com',
		role: 'sales-agent',
		department: 'Sales',
		status: 'active',
		lastActive: '2025-06-02T06:00:00',
		managerId: 'user-2',
	},
];

export const initialAccessModules: AccessModule[] = [
	{
		id: 'mod-dashboard',
		name: 'Dashboard',
		description: 'Overview metrics and widgets',
		access: {
			admin: 'write',
			manager: 'write',
			'sales-agent': 'read',
			'support-agent': 'read',
			accountant: 'read',
		},
	},
	{
		id: 'mod-leads',
		name: 'Leads',
		description: 'Lead list and detail views',
		access: {
			admin: 'write',
			manager: 'write',
			'sales-agent': 'write',
			'support-agent': 'read',
			accountant: 'none',
		},
	},
	{
		id: 'mod-pipeline',
		name: 'Sales Pipeline',
		description: 'Deals kanban and stages',
		access: {
			admin: 'write',
			manager: 'write',
			'sales-agent': 'write',
			'support-agent': 'none',
			accountant: 'none',
		},
	},
	{
		id: 'mod-tickets',
		name: 'Tickets',
		description: 'Support ticket workspace',
		access: {
			admin: 'write',
			manager: 'write',
			'sales-agent': 'read',
			'support-agent': 'write',
			accountant: 'none',
		},
	},
	{
		id: 'mod-invoices',
		name: 'Invoices & Payments',
		description: 'Billing and payment records',
		access: {
			admin: 'write',
			manager: 'read',
			'sales-agent': 'none',
			'support-agent': 'none',
			accountant: 'write',
		},
	},
	{
		id: 'mod-users',
		name: 'User Management',
		description: 'Users, roles, and access control',
		access: {
			admin: 'write',
			manager: 'read',
			'sales-agent': 'none',
			'support-agent': 'none',
			accountant: 'none',
		},
	},
	{
		id: 'mod-settings',
		name: 'Settings',
		description: 'System and workspace configuration',
		access: {
			admin: 'write',
			manager: 'none',
			'sales-agent': 'none',
			'support-agent': 'none',
			accountant: 'none',
		},
	},
];

export const departmentNames = initialDepartments.map(
	(department) => department.name
);
