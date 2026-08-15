'use client';

import { useThemeSettings } from '@/components/providers/app-providers';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet';
import { themeFontOptions } from '@/lib/theme-fonts';
import { cn } from '@/lib/utils';
import type { ThemeColor, ThemeRadius } from '@/types/crm';
import { Palette, RotateCcw } from 'lucide-react';

const colors: { value: ThemeColor; label: string; className: string }[] = [
	{ value: 'neutral', label: 'Neutral', className: 'bg-neutral-800' },
	{ value: 'blue', label: 'Blue', className: 'bg-blue-600' },
	{ value: 'green', label: 'Green', className: 'bg-green-600' },
	{ value: 'orange', label: 'Orange', className: 'bg-orange-500' },
	{ value: 'violet', label: 'Violet', className: 'bg-violet-600' },
	{ value: 'rose', label: 'Rose', className: 'bg-rose-500' },
];

const radii: { value: ThemeRadius; label: string }[] = [
	{ value: 'none', label: 'None' },
	{ value: 'sm', label: 'Small' },
	{ value: 'md', label: 'Medium' },
	{ value: 'lg', label: 'Large' },
	{ value: 'xl', label: 'Extra Large' },
];

export function ThemeSettingsSheet() {
	const { settings, updateSettings, resetSettings } = useThemeSettings();

	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button variant="ghost" size="icon" aria-label="Theme settings">
					<Palette className="size-4" />
				</Button>
			</SheetTrigger>
			<SheetContent className="overflow-y-auto sm:max-w-md">
				<SheetHeader>
					<SheetTitle>Appearance</SheetTitle>
					<SheetDescription>
						Customize colors, border radius, and typography.
					</SheetDescription>
				</SheetHeader>
				<div className="mt-6 space-y-6 px-4 pb-6">
					<div className="space-y-3">
						<Label>Primary Color</Label>
						<div className="grid grid-cols-3 gap-2">
							{colors.map((color) => (
								<button
									key={color.value}
									type="button"
									onClick={() => updateSettings({ color: color.value })}
									className={cn(
										'flex flex-col items-center gap-2 rounded-lg border p-3 transition-colors hover:bg-muted',
										settings.color === color.value &&
											'border-primary ring-1 ring-primary'
									)}
								>
									<div className={cn('size-6 rounded-full', color.className)} />
									<span className="text-xs">{color.label}</span>
								</button>
							))}
						</div>
					</div>

					<Separator />

					<div className="space-y-3">
						<Label>Border Radius</Label>
						<div className="flex flex-wrap gap-2">
							{radii.map((radius) => (
								<Button
									key={radius.value}
									variant={
										settings.radius === radius.value ? 'default' : 'outline'
									}
									size="sm"
									onClick={() => updateSettings({ radius: radius.value })}
								>
									{radius.label}
								</Button>
							))}
						</div>
					</div>

					<Separator />

					<div className="space-y-3">
						<Label>Font Family</Label>
						<div className="flex flex-wrap gap-2">
							{themeFontOptions.map((font) => (
								<Button
									key={font.value}
									variant={settings.font === font.value ? 'default' : 'outline'}
									size="sm"
									onClick={() => updateSettings({ font: font.value })}
								>
									{font.label}
								</Button>
							))}
						</div>
					</div>

					<Separator />

					<Button variant="outline" className="w-full" onClick={resetSettings}>
						<RotateCcw className="mr-2 size-4" />
						Reset to defaults
					</Button>
				</div>
			</SheetContent>
		</Sheet>
	);
}
