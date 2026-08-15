'use client';

import { AuthSessionProvider } from '@/components/providers/session-provider';
import { QueryProvider } from '@/components/providers/query-provider';
import { SoundProvider } from '@/components/providers/sound-provider';
import { StoreProvider } from '@/components/providers/store-provider';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AuthProvider } from '@/features/auth/auth-context';
import {
	fontClasses,
	fontSansVariables,
	radiusValues,
	themeColorPresets,
} from '@/lib/theme-colors';
import type { ThemeSettings } from '@/types/crm';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import * as React from 'react';

const defaultSettings: ThemeSettings = {
	color: 'blue',
	radius: 'md',
	font: 'geist',
};

type ThemeSettingsContextType = {
	settings: ThemeSettings;
	updateSettings: (updates: Partial<ThemeSettings>) => void;
	resetSettings: () => void;
};

const ThemeSettingsContext =
	React.createContext<ThemeSettingsContextType | null>(null);

export function useThemeSettings() {
	const context = React.useContext(ThemeSettingsContext);
	if (!context) {
		throw new Error(
			'useThemeSettings must be used within ThemeSettingsProvider'
		);
	}
	return context;
}

function applyThemeSettings(settings: ThemeSettings) {
	const root = document.documentElement;
	const isDark = root.classList.contains('dark');
	const preset = themeColorPresets[settings.color];
	const colors = isDark ? preset.dark : preset.light;

	Object.entries(colors).forEach(([key, value]) => {
		root.style.setProperty(`--${key}`, value);
	});

	root.style.setProperty('--radius', radiusValues[settings.radius]);
	root.style.setProperty('--font-sans', fontSansVariables[settings.font]);
	root.dataset.font = settings.font;
}

export function ThemeSettingsProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const [settings, setSettings] =
		React.useState<ThemeSettings>(defaultSettings);

	const updateSettings = React.useCallback(
		(updates: Partial<ThemeSettings>) => {
			setSettings((prev) => {
				const next = { ...prev, ...updates };
				applyThemeSettings(next);
				return next;
			});
		},
		[]
	);

	const resetSettings = React.useCallback(() => {
		setSettings(defaultSettings);
		applyThemeSettings(defaultSettings);
	}, []);

	React.useEffect(() => {
		applyThemeSettings(settings);
	}, [settings]);

	React.useEffect(() => {
		const observer = new MutationObserver(() => {
			applyThemeSettings(settings);
		});
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['class'],
		});
		return () => observer.disconnect();
	}, [settings]);

	return (
		<ThemeSettingsContext.Provider
			value={{ settings, updateSettings, resetSettings }}
		>
			<div className={fontClasses[settings.font]}>{children}</div>
		</ThemeSettingsContext.Provider>
	);
}

export function AppProviders({ children }: { children: React.ReactNode }) {
	return (
		<StoreProvider>
			<QueryProvider>
				<NextThemesProvider attribute="class" defaultTheme="dark" enableSystem>
					<ThemeSettingsProvider>
						<SoundProvider>
							<AuthSessionProvider>
								<AuthProvider>
									<TooltipProvider>{children}</TooltipProvider>
								</AuthProvider>
							</AuthSessionProvider>
						</SoundProvider>
					</ThemeSettingsProvider>
				</NextThemesProvider>
			</QueryProvider>
		</StoreProvider>
	);
}
