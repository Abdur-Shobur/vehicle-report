import type { WorkOrderStatus } from '@/types';
import { Badge } from '@/components/ui/badge';
import {
	workOrderStatusLabels,
	workOrderStatusStyles,
} from '@/features/work-orders/work-order-utils';
import { cn } from '@/lib/utils';

interface WorkOrderStatusBadgeProps {
	status: WorkOrderStatus;
	className?: string;
}

export function WorkOrderStatusBadge({
	status,
	className,
}: WorkOrderStatusBadgeProps) {
	return (
		<Badge
			variant="secondary"
			className={cn(workOrderStatusStyles[status], className)}
		>
			{workOrderStatusLabels[status]}
		</Badge>
	);
}
