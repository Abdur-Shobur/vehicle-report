'use client';

import { FadeInSection } from '@/components/animations/fade-in';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarRail,
} from '@/components/ui/sidebar';
import { navGroups } from '@/lib/navigation';
import { LayoutGrid } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const STAGGER = 0.04;
const BASE_DELAY = 0.06;

export function AppSidebar() {
	const pathname = usePathname();
	let navIndex = 0;

	return (
		<Sidebar collapsible="icon">
			<SidebarHeader>
				<SidebarMenu>
					<SidebarMenuItem>
						<FadeInSection
							trigger="mount"
							direction="right"
							duration={0.4}
							className="w-full"
						>
							<SidebarMenuButton size="lg" asChild>
								<Link href="/dashboard">
									<div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
										<LayoutGrid className="size-4" />
									</div>
									<div className="grid flex-1 text-left text-sm leading-tight">
										<span className="truncate font-semibold">DB</span>
										<span className="truncate text-xs text-muted-foreground">
											Enterprise Suite
										</span>
									</div>
								</Link>
							</SidebarMenuButton>
						</FadeInSection>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>
			<SidebarContent>
				{navGroups.map((group, groupIndex) => (
					<SidebarGroup key={group.label}>
						<FadeInSection
							trigger="mount"
							direction="right"
							delay={BASE_DELAY + groupIndex * 0.02}
							duration={0.35}
						>
							<SidebarGroupLabel>{group.label}</SidebarGroupLabel>
						</FadeInSection>
						<SidebarGroupContent>
							<SidebarMenu>
								{group.items.map((item) => {
									const isActive =
										pathname === item.href ||
										pathname.startsWith(`${item.href}/`);
									const delay = BASE_DELAY + navIndex * STAGGER;
									navIndex += 1;

									return (
										<SidebarMenuItem key={item.href}>
											<FadeInSection
												trigger="mount"
												direction="right"
												delay={delay}
												duration={0.35}
												className="w-full"
											>
												<SidebarMenuButton
													asChild
													isActive={isActive}
													tooltip={item.title}
												>
													<Link href={item.href}>
														<item.icon />
														<span>{item.title}</span>
													</Link>
												</SidebarMenuButton>
											</FadeInSection>
										</SidebarMenuItem>
									);
								})}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				))}
			</SidebarContent>
			<SidebarFooter>
				<SidebarMenu>
					<SidebarMenuItem>
						<FadeInSection
							trigger="mount"
							direction="right"
							delay={BASE_DELAY + navIndex * STAGGER}
							duration={0.4}
							className="w-full"
						>
							<SidebarMenuButton size="lg">
								<Avatar className="size-8">
									<AvatarFallback>JD</AvatarFallback>
								</Avatar>
								<div className="grid flex-1 text-left text-sm leading-tight">
									<span className="truncate font-semibold">John Doe</span>
									<span className="truncate text-xs text-muted-foreground">
										john@company.com
									</span>
								</div>
							</SidebarMenuButton>
						</FadeInSection>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	);
}
