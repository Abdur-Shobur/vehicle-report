import type { AuthUser, PendingAuth } from '@/types/auth';

export function getInitials(name: string): string {
	return name
		.split(' ')
		.map((part) => part[0])
		.join('')
		.slice(0, 2)
		.toUpperCase();
}

export function createSessionUser(
	name: string,
	email: string,
	options?: Partial<Pick<AuthUser, 'emailVerified' | 'twoFactorEnabled'>>
): AuthUser {
	return {
		id: crypto.randomUUID(),
		name: name.trim(),
		email: email.trim().toLowerCase(),
		initials: getInitials(name),
		emailVerified: options?.emailVerified ?? true,
		twoFactorEnabled: options?.twoFactorEnabled ?? false,
	};
}

export const PENDING_AUTH_KEY = 'db-pending-auth';

export function loadPendingAuth(): PendingAuth | null {
	if (typeof window === 'undefined') return null;
	const raw = sessionStorage.getItem(PENDING_AUTH_KEY);
	if (!raw) return null;
	try {
		return JSON.parse(raw) as PendingAuth;
	} catch {
		return null;
	}
}

export function savePendingAuth(pending: PendingAuth | null): void {
	if (typeof window === 'undefined') return;
	if (pending) {
		sessionStorage.setItem(PENDING_AUTH_KEY, JSON.stringify(pending));
	} else {
		sessionStorage.removeItem(PENDING_AUTH_KEY);
	}
}
