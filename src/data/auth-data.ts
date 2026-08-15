import type { AuthUser } from '@/types/auth';

export const DEMO_OTP_CODE = '123456';
export const DEMO_EMAIL_CODE = '123456';

export const mockAuthUsers: AuthUser[] = [
	{
		id: '1',
		name: 'John Doe',
		email: 'demo@db.com',
		initials: 'JD',
		emailVerified: true,
		twoFactorEnabled: true,
	},
	{
		id: '2',
		name: 'Jane Smith',
		email: 'jane@company.com',
		initials: 'JS',
		emailVerified: true,
		twoFactorEnabled: false,
	},
];

export const demoCredentials = {
	email: 'demo@db.com',
	password: 'password123',
};

/** Internal token for mock register / social completion via NextAuth credentials. */
export const NEXUS_COMPLETE_PASSWORD = '__nexus_complete__';
