import type { QuoteStatus } from '@/types';
import { Badge } from '@/components/ui/badge';
import { quoteStatusLabels, quoteStatusStyles } from '@/features/quotes/quote-utils';
import { cn } from '@/lib/utils';

interface QuoteStatusBadgeProps {
	status: QuoteStatus;
	className?: string;
}

export function QuoteStatusBadge({ status, className }: QuoteStatusBadgeProps) {
	return (
		<Badge variant="secondary" className={cn(quoteStatusStyles[status], className)}>
			{quoteStatusLabels[status]}
		</Badge>
	);
}
