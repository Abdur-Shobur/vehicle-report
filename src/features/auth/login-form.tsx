'use client';

import { useSound } from '@/components/providers/sound-provider';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { demoCredentials } from '@/data/auth-data';
import { useAuth } from '@/features/auth/auth-context';
import {
	loginFormSchema,
	type LoginFormData,
} from '@/features/auth/auth-schema';
import { AuthShell } from '@/features/auth/auth-shell';
import { SocialLoginButtons } from '@/features/auth/social-login-buttons';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

export function LoginForm() {
	const router = useRouter();
	const { login } = useAuth();
	const { playCreate, playError } = useSound();
	const form = useForm<LoginFormData>({
		resolver: zodResolver(loginFormSchema),
		defaultValues: {
			email: demoCredentials.email,
			password: demoCredentials.password,
			rememberMe: true,
		},
	});

	const onSubmit = form.handleSubmit(
		async (data) => {
			const result = await login(data.email, data.password);
			if (!result.success) {
				playError();
				toast.error(result.error ?? 'Login failed.');
				return;
			}

			playCreate();
			if (result.requires2FA) {
				toast.success('Enter your 2FA code to continue.');
				router.push('/two-factor');
				return;
			}

			toast.success('Welcome back!');
			router.push('/dashboard');
		},
		() => {
			playError();
		}
	);

	return (
		<AuthShell
			title="Welcome back"
			description="Sign in to your DB account to continue."
			footer={
				<p className="text-center text-sm text-muted-foreground">
					Don&apos;t have an account?{' '}
					<Link
						href="/register"
						className="font-medium text-primary hover:underline"
					>
						Create account
					</Link>
				</p>
			}
		>
			<form onSubmit={onSubmit} className="space-y-6">
				<SocialLoginButtons onContinue={() => router.push('/verify-email')} />

				<Field data-invalid={!!form.formState.errors.email}>
					<FieldLabel htmlFor="login-email">Email</FieldLabel>
					<Input
						id="login-email"
						type="email"
						autoComplete="email"
						aria-invalid={!!form.formState.errors.email}
						{...form.register('email')}
					/>
					<FieldError errors={[form.formState.errors.email]} />
				</Field>

				<Field data-invalid={!!form.formState.errors.password}>
					<div className="flex items-center justify-between">
						<FieldLabel htmlFor="login-password">Password</FieldLabel>
						<Link
							href="/forgot-password"
							className="text-sm text-primary hover:underline"
						>
							Forgot password?
						</Link>
					</div>
					<Input
						id="login-password"
						type="password"
						autoComplete="current-password"
						aria-invalid={!!form.formState.errors.password}
						{...form.register('password')}
					/>
					<FieldError errors={[form.formState.errors.password]} />
				</Field>

				<div className="flex items-center gap-2">
					<Checkbox
						id="remember-me"
						checked={form.watch('rememberMe')}
						onCheckedChange={(checked) =>
							form.setValue('rememberMe', checked === true)
						}
					/>
					<label htmlFor="remember-me" className="text-sm">
						Remember me for 30 days
					</label>
				</div>

				<Button type="submit" className="w-full">
					Sign in
				</Button>
			</form>
		</AuthShell>
	);
}
