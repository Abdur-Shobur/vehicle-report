import type { ThemeFont } from '@/types/crm';

export const themeFontOptions: { value: ThemeFont; label: string }[] = [
	{ value: 'geist', label: 'Geist' },
	{ value: 'inter', label: 'Inter' },
	{ value: 'roboto', label: 'Roboto' },
	{ value: 'poppins', label: 'Poppins' },
	{ value: 'open-sans', label: 'Open Sans' },
	{ value: 'lato', label: 'Lato' },
	{ value: 'nunito', label: 'Nunito' },
	{ value: 'merriweather', label: 'Merriweather' },
	{ value: 'jetbrains-mono', label: 'JetBrains Mono' },
	{ value: 'system', label: 'System UI' },
	{ value: 'serif', label: 'Serif' },
	{ value: 'mono', label: 'Monospace' },
];

/** Tailwind classes applied on the app shell when a font is selected. */
export const fontClasses: Record<ThemeFont, string> = {
	geist: 'font-[family-name:var(--font-geist-sans)]',
	inter: 'font-[family-name:var(--font-inter)]',
	roboto: 'font-[family-name:var(--font-roboto)]',
	poppins: 'font-[family-name:var(--font-poppins)]',
	'open-sans': 'font-[family-name:var(--font-open-sans)]',
	lato: 'font-[family-name:var(--font-lato)]',
	nunito: 'font-[family-name:var(--font-nunito)]',
	merriweather: 'font-[family-name:var(--font-merriweather)]',
	'jetbrains-mono': 'font-[family-name:var(--font-jetbrains-mono)]',
	system: 'font-[system-ui,sans-serif]',
	serif: 'font-[ui-serif,Georgia,Cambria,Times_New_Roman,Times,serif]',
	mono: 'font-[family-name:var(--font-jetbrains-mono),ui-monospace,monospace]',
};

/** CSS variable used for --font-sans when theme font changes. */
export const fontSansVariables: Record<ThemeFont, string> = {
	geist: 'var(--font-geist-sans)',
	inter: 'var(--font-inter)',
	roboto: 'var(--font-roboto)',
	poppins: 'var(--font-poppins)',
	'open-sans': 'var(--font-open-sans)',
	lato: 'var(--font-lato)',
	nunito: 'var(--font-nunito)',
	merriweather: 'var(--font-merriweather)',
	'jetbrains-mono': 'var(--font-jetbrains-mono)',
	system: 'system-ui, sans-serif',
	serif: 'ui-serif, Georgia, serif',
	mono: 'var(--font-jetbrains-mono), ui-monospace, monospace',
};
