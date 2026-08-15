import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { FadeInSection } from '../animations/fade-in';

interface PagePlaceholderProps {
	title: string;
	description: string;
	children?: React.ReactNode;
}

export function PageHeader({ title, description }: PagePlaceholderProps) {
	return (
		<FadeInSection direction="up" duration={0.45}>
			<div className="mb-6">
				<h1 className="text-2xl font-bold tracking-tight">{title}</h1>
				<p className="text-muted-foreground">{description}</p>
			</div>
		</FadeInSection>
	);
}

export function PlaceholderCard({
	title,
	description,
	children,
}: PagePlaceholderProps) {
	return (
		<Card>
			<CardHeader>
				<CardTitle>{title}</CardTitle>
				<CardDescription>{description}</CardDescription>
			</CardHeader>
			<CardContent>{children}</CardContent>
		</Card>
	);
}
