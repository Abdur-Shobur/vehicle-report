'use client';

import { FadeInSection } from '@/components/animations/fade-in';
import { AuthBrandPanel } from '@/features/auth/auth-brand-panel';

interface AuthShellProps {
	title: string;
	description: string;
	children: React.ReactNode;
	footer?: React.ReactNode;
}

export function AuthShell({
	title,
	description,
	children,
	footer,
}: AuthShellProps) {
	return (
		<div className="grid min-h-screen lg:grid-cols-2">
			<AuthBrandPanel />
			<div className="flex items-center justify-center p-6 sm:p-10">
				<div className="w-full max-w-md space-y-8">
					<FadeInSection trigger="mount" direction="up" duration={0.4}>
						<div className="space-y-2 lg:hidden">
							<div className="flex items-center gap-2">
								<div className="flex size-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
									N
								</div>
								<span className="text-lg font-semibold">DB</span>
							</div>
						</div>
					</FadeInSection>

					<FadeInSection
						trigger="mount"
						direction="up"
						delay={0.08}
						duration={0.45}
					>
						<div className="space-y-2">
							<h1 className="text-2xl font-bold tracking-tight">{title}</h1>
							<p className="text-sm text-muted-foreground">{description}</p>
						</div>
					</FadeInSection>

					<FadeInSection
						trigger="mount"
						direction="up"
						delay={0.16}
						duration={0.45}
					>
						{children}
					</FadeInSection>

					{footer ? (
						<FadeInSection
							trigger="mount"
							direction="up"
							delay={0.24}
							duration={0.4}
						>
							{footer}
						</FadeInSection>
					) : null}
				</div>
			</div>
		</div>
	);
}
