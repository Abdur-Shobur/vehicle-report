'use client';

import {
	DEMO_EMAIL_CODE,
	DEMO_OTP_CODE,
	demoCredentials,
	mockAuthUsers,
	NEXUS_COMPLETE_PASSWORD,
} from '@/data/auth-data';
import {
	getInitials,
	loadPendingAuth,
	savePendingAuth,
} from '@/features/auth/auth-utils';
import type { AuthUser, PendingAuth, SocialProvider } from '@/types/auth';
import type { Session } from 'next-auth';
import { signIn, signOut, useSession } from 'next-auth/react';
import * as React from 'react';

type AuthContextValue = {
	user: AuthUser | null;
	pendingAuth: PendingAuth | null;
	isAuthenticated: boolean;
	isHydrated: boolean;
	login: (
		email: string,
		password: string
	) => Promise<{ success: boolean; error?: string; requires2FA?: boolean }>;
	register: (
		name: string,
		email: string
	) => { success: boolean; error?: string };
	requestPasswordReset: (email: string) => { success: boolean; error?: string };
	verifyEmail: (code: string) => { success: boolean; error?: string };
	verifyOtp: (code: string) => Promise<{ success: boolean; error?: string }>;
	verifyTwoFactor: (
		code: string
	) => Promise<{ success: boolean; error?: string }>;
	resetPassword: (password: string) => void;
	socialLogin: (provider: SocialProvider) => void;
	resendVerification: () => void;
	logout: () => Promise<void>;
	clearPendingAuth: () => void;
};

const AuthContext = React.createContext<AuthContextValue | null>(null);

function sessionToUser(session: Session | null): AuthUser | null {
	if (!session?.user?.email) {
		return null;
	}

	const name = session.user.name ?? 'User';
	return {
		id: session.user.id,
		name,
		email: session.user.email,
		initials: session.user.initials ?? getInitials(name),
		emailVerified: session.user.crmEmailVerified ?? true,
		twoFactorEnabled: session.user.twoFactorEnabled ?? false,
	};
}

function setPending(pending: PendingAuth | null) {
	savePendingAuth(pending);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const { data: session, status } = useSession();
	const [pendingAuth, setPendingAuthState] = React.useState<PendingAuth | null>(
		null
	);

	React.useEffect(() => {
		setPendingAuthState(loadPendingAuth());
	}, []);

	const updatePending = React.useCallback((pending: PendingAuth | null) => {
		setPendingAuthState(pending);
		setPending(pending);
	}, []);

	const completeNextAuthSession = React.useCallback(
		async (pending: PendingAuth) => {
			const result = await signIn('credentials', {
				email: pending.email,
				password: NEXUS_COMPLETE_PASSWORD,
				flow: 'complete',
				name: pending.name ?? pending.provider ?? 'New User',
				redirect: false,
			});

			if (result?.error) {
				return false;
			}

			updatePending(null);
			return true;
		},
		[updatePending]
	);

	const login = React.useCallback(
		async (email: string, password: string) => {
			const normalizedEmail = email.trim().toLowerCase();

			if (
				normalizedEmail !== demoCredentials.email.toLowerCase() ||
				password !== demoCredentials.password
			) {
				return {
					success: false,
					error: 'Invalid email or password. Try demo@db.com / password123',
				};
			}

			const sessionUser = mockAuthUsers[0];

			if (sessionUser.twoFactorEnabled) {
				updatePending({
					step: 'two-factor',
					email: sessionUser.email,
					name: sessionUser.name,
					purpose: 'login',
				});
				return { success: true, requires2FA: true };
			}

			const result = await signIn('credentials', {
				email: normalizedEmail,
				password,
				redirect: false,
			});

			if (result?.error) {
				return { success: false, error: 'Sign in failed. Please try again.' };
			}

			return { success: true };
		},
		[updatePending]
	);

	const register = React.useCallback(
		(name: string, email: string) => {
			updatePending({
				step: 'verify-email',
				email: email.trim().toLowerCase(),
				name: name.trim(),
				purpose: 'register',
			});
			return { success: true };
		},
		[updatePending]
	);

	const requestPasswordReset = React.useCallback(
		(email: string) => {
			updatePending({
				step: 'verify-otp',
				email: email.trim().toLowerCase(),
				purpose: 'reset-password',
			});
			return { success: true };
		},
		[updatePending]
	);

	const verifyEmail = React.useCallback(
		(code: string) => {
			if (!pendingAuth || pendingAuth.step !== 'verify-email') {
				return { success: false, error: 'No pending email verification.' };
			}
			if (code !== DEMO_EMAIL_CODE) {
				return { success: false, error: 'Invalid verification code.' };
			}
			updatePending({
				...pendingAuth,
				step: 'verify-otp',
			});
			return { success: true };
		},
		[pendingAuth, updatePending]
	);

	const verifyOtp = React.useCallback(
		async (code: string) => {
			if (!pendingAuth) {
				return { success: false, error: 'No pending verification.' };
			}
			if (code !== DEMO_OTP_CODE) {
				return { success: false, error: 'Invalid OTP code.' };
			}

			if (pendingAuth.purpose === 'reset-password') {
				updatePending({
					...pendingAuth,
					step: 'reset-password',
				});
				return { success: true };
			}

			if (
				pendingAuth.purpose === 'register' ||
				pendingAuth.purpose === 'social'
			) {
				const ok = await completeNextAuthSession(pendingAuth);
				if (!ok) {
					return { success: false, error: 'Could not create session.' };
				}
				return { success: true };
			}

			return { success: true };
		},
		[pendingAuth, updatePending, completeNextAuthSession]
	);

	const verifyTwoFactor = React.useCallback(
		async (code: string) => {
			if (!pendingAuth || pendingAuth.step !== 'two-factor') {
				return { success: false, error: 'No pending 2FA verification.' };
			}
			if (code !== DEMO_OTP_CODE) {
				return { success: false, error: 'Invalid authentication code.' };
			}

			const result = await signIn('credentials', {
				email: pendingAuth.email,
				password: demoCredentials.password,
				redirect: false,
			});

			if (result?.error) {
				return { success: false, error: 'Sign in failed. Please try again.' };
			}

			updatePending(null);
			return { success: true };
		},
		[pendingAuth, updatePending]
	);

	const resetPassword = React.useCallback(
		(_password: string) => {
			updatePending(null);
		},
		[updatePending]
	);

	const socialLogin = React.useCallback(
		(provider: SocialProvider) => {
			updatePending({
				step: 'verify-email',
				email: `user+${provider}@db.com`,
				name: `${provider.charAt(0).toUpperCase()}${provider.slice(1)} User`,
				purpose: 'social',
				provider,
			});
		},
		[updatePending]
	);

	const resendVerification = React.useCallback(() => {
		// Mock resend — no-op for UI demo
	}, []);

	const logout = React.useCallback(async () => {
		updatePending(null);
		await signOut({ redirect: false });
	}, [updatePending]);

	const clearPendingAuth = React.useCallback(() => {
		updatePending(null);
	}, [updatePending]);

	const user = sessionToUser(session);
	const isHydrated = status !== 'loading';
	const isAuthenticated = status === 'authenticated' && !!user;

	const value = React.useMemo(
		() => ({
			user,
			pendingAuth,
			isAuthenticated,
			isHydrated,
			login,
			register,
			requestPasswordReset,
			verifyEmail,
			verifyOtp,
			verifyTwoFactor,
			resetPassword,
			socialLogin,
			resendVerification,
			logout,
			clearPendingAuth,
		}),
		[
			user,
			pendingAuth,
			isAuthenticated,
			isHydrated,
			login,
			register,
			requestPasswordReset,
			verifyEmail,
			verifyOtp,
			verifyTwoFactor,
			resetPassword,
			socialLogin,
			resendVerification,
			logout,
			clearPendingAuth,
		]
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	const context = React.useContext(AuthContext);
	if (!context) {
		throw new Error('useAuth must be used within AuthProvider');
	}
	return context;
}
