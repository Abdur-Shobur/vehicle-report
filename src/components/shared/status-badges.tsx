import { Badge } from "@/components/ui/badge";
import type { Priority, LeadStatus, InvoiceStatus, TaskStatus } from "@/types/crm";

const priorityStyles: Record<Priority, string> = {
  low: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  medium: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  high: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
  urgent: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
};

const leadStatusStyles: Record<LeadStatus, string> = {
  new: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  contacted: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  qualified: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  proposal: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  negotiation: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
  won: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
  lost: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
};

const invoiceStatusStyles: Record<InvoiceStatus, string> = {
  draft: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  sent: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  paid: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  overdue: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
};

const defaultTaskStatusStyle =
  "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";

const legacyTaskStatusStyles: Record<string, string> = {
  todo: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  "in-progress": "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  review: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  done: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <Badge variant="secondary" className={priorityStyles[priority]}>
      {priority}
    </Badge>
  );
}

export function LeadStatusBadge({ status }: { status: LeadStatus }) {
  return (
    <Badge variant="secondary" className={leadStatusStyles[status]}>
      {status.replace("-", " ")}
    </Badge>
  );
}

export function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  return (
    <Badge variant="secondary" className={invoiceStatusStyles[status]}>
      {status}
    </Badge>
  );
}

export function TaskStatusBadge({
  status,
  label,
}: {
  status: TaskStatus;
  label?: string;
}) {
  const displayLabel = label ?? status.replace(/-/g, " ");
  const style = legacyTaskStatusStyles[status] ?? defaultTaskStatusStyle;

  return (
    <Badge variant="secondary" className={style}>
      {displayLabel}
    </Badge>
  );
}

export function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 80
      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
      : score >= 60
        ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
        : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";

  return (
    <Badge variant="secondary" className={color}>
      {score}
    </Badge>
  );
}
