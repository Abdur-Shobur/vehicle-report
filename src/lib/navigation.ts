import {
	Building2,
	ClipboardList,
	FileText,
	LayoutDashboard,
	Package,
	Users,
} from 'lucide-react';

export const navGroups = [
	{
		label: 'Overview',
		items: [
			{ title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
		],
	},
	{
		label: 'Operations',
		items: [
			{ title: 'Customers', href: '/customers', icon: Building2 },
			{ title: 'Quotes', href: '/quotes', icon: FileText },
			{ title: 'Work Orders', href: '/work-orders', icon: ClipboardList },
			{ title: 'Warehouse', href: '/warehouse', icon: Package },
		],
	},
	{
		label: 'Administration',
		items: [{ title: 'Users', href: '/users', icon: Users }],
	},
] as const;

export const breadcrumbLabels: Record<string, string> = {
	dashboard: 'Dashboard',
	customers: 'Customers',
	quotes: 'Quotes',
	'work-orders': 'Work Orders',
	warehouse: 'Warehouse',
	new: 'New',
	edit: 'Edit',
	users: 'Users',
};
