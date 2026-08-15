import { AppProviders } from '@/components/providers/app-providers';
import { Toaster } from '@/components/ui/sonner';
import type { Metadata } from 'next';
import {
	Geist,
	Geist_Mono,
	Inter,
	JetBrains_Mono,
	Lato,
	Merriweather,
	Nunito,
	Open_Sans,
	Poppins,
	Roboto,
} from 'next/font/google';
import './globals.css';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

const inter = Inter({
	variable: '--font-inter',
	subsets: ['latin'],
});

const roboto = Roboto({
	variable: '--font-roboto',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
});

const poppins = Poppins({
	variable: '--font-poppins',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
});

const openSans = Open_Sans({
	variable: '--font-open-sans',
	subsets: ['latin'],
});

const lato = Lato({
	variable: '--font-lato',
	subsets: ['latin'],
	weight: ['400', '700'],
});

const nunito = Nunito({
	variable: '--font-nunito',
	subsets: ['latin'],
});

const merriweather = Merriweather({
	variable: '--font-merriweather',
	subsets: ['latin'],
	weight: ['400', '700'],
});

const jetbrainsMono = JetBrains_Mono({
	variable: '--font-jetbrains-mono',
	subsets: ['latin'],
});

const fontVariables = [
	geistSans.variable,
	geistMono.variable,
	inter.variable,
	roboto.variable,
	poppins.variable,
	openSans.variable,
	lato.variable,
	nunito.variable,
	merriweather.variable,
	jetbrainsMono.variable,
].join(' ');

export const metadata: Metadata = {
	title: 'DB',
	description: 'Database Dashboard',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${fontVariables} h-full antialiased`}
			suppressHydrationWarning
		>
			<body className="min-h-full font-sans">
				<AppProviders>
					{children}
					<Toaster />
				</AppProviders>
			</body>
		</html>
	);
}
