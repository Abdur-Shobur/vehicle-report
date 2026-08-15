'use client';

import { Button } from '@/components/ui/button';
import {
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
} from '@/components/ui/command';
import { customers } from '@/data/mock-data';
import { navGroups } from '@/lib/navigation';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import * as React from 'react';

export function GlobalSearch() {
	const [open, setOpen] = React.useState(false);
	const router = useRouter();

	React.useEffect(() => {
		const down = (e: KeyboardEvent) => {
			if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
				e.preventDefault();
				setOpen((prev) => !prev);
			}
		};
		document.addEventListener('keydown', down);
		return () => document.removeEventListener('keydown', down);
	}, []);

	const navigate = (href: string) => {
		setOpen(false);
		router.push(href);
	};

	return (
		<>
			<Button
				variant="ghost"
				size="icon"
				className="relative h-9 w-full justify-start gap-2 text-muted-foreground sm:w-64"
				onClick={() => setOpen(true)}
			>
				<Search className="size-4 shrink-0" />
				<span className="hidden sm:inline-flex">Search...</span>
				<kbd className="pointer-events-none ml-auto hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium sm:flex">
					<span className="text-xs">⌘</span>K
				</kbd>
			</Button>
			<CommandDialog open={open} onOpenChange={setOpen}>
				<CommandInput placeholder="Search pages, customers, leads..." />
				<CommandList>
					<CommandEmpty>No results found.</CommandEmpty>
					{navGroups.map((group) => (
						<CommandGroup key={group.label} heading={group.label}>
							{group.items.map((item) => (
								<CommandItem
									key={item.href}
									onSelect={() => navigate(item.href)}
								>
									<item.icon className="mr-2 size-4" />
									{item.title}
								</CommandItem>
							))}
						</CommandGroup>
					))}
					<CommandSeparator />
					<CommandGroup heading="Customers">
						{customers.slice(0, 4).map((customer) => (
							<CommandItem
								key={customer.id}
								onSelect={() => navigate(`/customers/${customer.id}`)}
							>
								{customer.name} — {customer.company}
							</CommandItem>
						))}
					</CommandGroup>
					<CommandGroup heading="Leads">
						{/* {leads.slice(0, 4).map((lead) => (
							<CommandItem
								key={lead.id}
								onSelect={() => navigate(`/leads/${lead.id}`)}
							>
								{lead.name} — {lead.company}
							</CommandItem>
						))} */}
					</CommandGroup>
				</CommandList>
			</CommandDialog>
		</>
	);
}
