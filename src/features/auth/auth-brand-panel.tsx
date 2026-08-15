'use client';

import { FadeInSection } from '@/components/animations/fade-in';
import { CheckCircle2 } from 'lucide-react';

const highlights = [
	'Enterprise-grade CRM dashboard',
	'Pipeline, leads, and customer management',
	'Email, SMS, and support workflows',
	'Secure authentication with 2FA support',
];

export function AuthBrandPanel() {
	return (
		<div className="relative hidden overflow-hidden bg-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.25),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.18),transparent_40%)]" />
			<div className="relative">
				<FadeInSection trigger="mount" direction="right" duration={0.45}>
					<div className="mb-8 flex items-center gap-3">
						<div className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-lg font-bold">
							N
						</div>
						<div>
							<p className="text-lg font-semibold">DB</p>
							<p className="text-sm text-slate-300">Enterprise CRM Platform</p>
						</div>
					</div>
				</FadeInSection>
				<FadeInSection
					trigger="mount"
					direction="right"
					delay={0.1}
					duration={0.5}
					blur
				>
					<h2 className="max-w-md text-3xl font-bold tracking-tight">
						Manage your customer relationships with confidence.
					</h2>
					<p className="mt-4 max-w-md text-slate-300">
						Sign in to access your dashboard, automate workflows, and grow
						revenue with a modern CRM built for teams.
					</p>
				</FadeInSection>
			</div>
			<ul className="relative space-y-3">
				{highlights.map((item, index) => (
					<FadeInSection
						key={item}
						trigger="mount"
						direction="right"
						delay={0.2 + index * 0.08}
						duration={0.4}
					>
						<li className="flex items-start gap-3 text-sm text-slate-200">
							<CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
							{item}
						</li>
					</FadeInSection>
				))}
			</ul>
		</div>
	);
}
