import {
	demoCredentials,
	mockAuthUsers,
	NEXUS_COMPLETE_PASSWORD,
} from '@/data/auth-data';
import { createSessionUser } from '@/features/auth/auth-utils';
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

export const { handlers, auth, signIn, signOut } = NextAuth({
	trustHost: true,
	providers: [
		Credentials({
			name: 'Credentials',
			credentials: {
				email: { label: 'Email', type: 'email' },
				password: { label: 'Password', type: 'password' },
				flow: { label: 'Flow', type: 'text' },
				name: { label: 'Name', type: 'text' },
			},
			async authorize(credentials) {
				if (!credentials) {
					return null;
				}

				const flow = credentials.flow as string | undefined;
				const email = String(credentials.email ?? '')
					.trim()
					.toLowerCase();
				const password = String(credentials.password ?? '');

				if (flow === 'complete') {
					const name = String(credentials.name ?? 'User').trim();
					if (password !== NEXUS_COMPLETE_PASSWORD || !email || !name) {
						return null;
					}

					const user = createSessionUser(name, email, { emailVerified: true });
					return {
						id: user.id,
						name: user.name,
						email: user.email,
						initials: user.initials,
						crmEmailVerified: user.emailVerified,
						twoFactorEnabled: user.twoFactorEnabled,
					};
				}

				if (
					email !== demoCredentials.email.toLowerCase() ||
					password !== demoCredentials.password
				) {
					return null;
				}

				const user = mockAuthUsers[0];
				return {
					id: user.id,
					name: user.name,
					email: user.email,
					initials: user.initials,
					crmEmailVerified: user.emailVerified,
					twoFactorEnabled: user.twoFactorEnabled,
				};
			},
		}),
	],
	pages: {
		signIn: '/login',
	},
	session: {
		strategy: 'jwt',
	},
	callbacks: {
		jwt({ token, user }) {
			if (user) {
				token.id = user.id;
				token.initials = user.initials;
				token.crmEmailVerified = user.crmEmailVerified;
				token.twoFactorEnabled = user.twoFactorEnabled;
			}
			return token;
		},
		session({ session, token }) {
			if (session.user) {
				session.user.id = String(token.id ?? '');
				session.user.initials = String(token.initials ?? '');
				session.user.crmEmailVerified = Boolean(token.crmEmailVerified);
				session.user.twoFactorEnabled = Boolean(token.twoFactorEnabled);
			}
			return session;
		},
	},
	secret: process.env.AUTH_SECRET ?? 'db-dev-auth-secret',
});
