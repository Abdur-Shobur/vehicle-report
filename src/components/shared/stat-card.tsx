import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatNumber } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';
import { TrendingDown, TrendingUp } from 'lucide-react';

interface StatCardProps {
	title: string;
	value: number;
	change: number;
	icon: LucideIcon;
	format?: 'currency' | 'number' | 'percent';
	className?: string;
	delay?: number;
}

export function StatCard({
	title,
	value,
	change,
	icon: Icon,
	format = 'number',
	className,
	delay = 0,
}: StatCardProps) {
	const formattedValue =
		format === 'currency'
			? formatCurrency(value)
			: format === 'percent'
				? `${value}%`
				: formatNumber(value);

	const isPositive = change >= 0;

	return (
		<Card className={cn('', className)} delay={delay}>
			<CardHeader className="flex flex-row items-center justify-between pb-2">
				<CardTitle className="text-sm font-medium text-muted-foreground">
					{title}
				</CardTitle>
				<Icon className="size-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div className="text-2xl font-bold">{formattedValue}</div>
				<div className="mt-1 flex items-center gap-1 text-xs">
					{isPositive ? (
						<TrendingUp className="size-3 text-green-600" />
					) : (
						<TrendingDown className="size-3 text-red-600" />
					)}
					<span className={isPositive ? 'text-green-600' : 'text-red-600'}>
						{isPositive ? '+' : ''}
						{change}%
					</span>
					<span className="text-muted-foreground">vs last month</span>
				</div>
			</CardContent>
		</Card>
	);
}
