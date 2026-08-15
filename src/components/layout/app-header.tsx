'use client';

import { FadeInSection } from '@/components/animations/fade-in';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { AppBreadcrumbs } from './app-breadcrumbs';
import { GlobalSearch } from './global-search';
import { NotificationsDropdown } from './notifications-dropdown';
import { ThemeSettingsSheet } from './theme-settings-sheet';
import { ThemeToggle } from './theme-toggle';
import { UserMenu } from './user-menu';

const headerActions = [
	{ id: 'search', node: <GlobalSearch /> },
	{ id: 'theme-settings', node: <ThemeSettingsSheet /> },
	{ id: 'theme-toggle', node: <ThemeToggle /> },
	{ id: 'notifications', node: <NotificationsDropdown /> },
	{ id: 'user-menu', node: <UserMenu /> },
] as const;

export function AppHeader() {
	return (
		<header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80">
			<FadeInSection
				trigger="mount"
				direction="right"
				duration={0.4}
				className="flex items-center gap-2"
			>
				<SidebarTrigger className="-ml-1" />
				<Separator
					orientation="vertical"
					className="mr-2 h-4 hidden md:block"
				/>
				<AppBreadcrumbs />
			</FadeInSection>

			<div className="ml-auto flex items-center  sm:gap-2">
				{headerActions.map((action, index) => (
					<FadeInSection
						key={action.id}
						trigger="mount"
						direction="left"
						delay={0.08 + index * 0.05}
						duration={0.35}
					>
						{action.node}
					</FadeInSection>
				))}
			</div>
		</header>
	);
}
