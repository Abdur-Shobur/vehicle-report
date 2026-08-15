import type { SparePart } from '@/types';
import { Badge } from '@/components/ui/badge';
import {
	isLowStock,
	stockStatusLabel,
	stockStatusStyles,
} from '@/features/warehouse/warehouse-utils';
import { cn } from '@/lib/utils';

interface SparePartStockBadgeProps {
	sparePart: Pick<SparePart, 'stockQty' | 'minimumStock'>;
	className?: string;
}

export function SparePartStockBadge({
	sparePart,
	className,
}: SparePartStockBadgeProps) {
	const low = isLowStock(sparePart);
	return (
		<Badge
			variant="secondary"
			className={cn(low ? stockStatusStyles.low : stockStatusStyles.ok, className)}
		>
			{stockStatusLabel(sparePart)}
		</Badge>
	);
}
