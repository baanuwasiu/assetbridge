import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type AccountingStatus =
  | "sent"
  | "paid"
  | "overdue"
  | "draft"
  | "open"
  | "inprogress"
  | "completed"
  | "notstarted"
  | "pending"
  | "accepted";

const statusConfig: Record<AccountingStatus, { label: string; variant: string }> = {
  paid: { label: "Paid", variant: "bg-green-500/10 text-green-600" },
  sent: { label: "Sent", variant: "bg-blue-500/10 text-blue-600" },
  open: { label: "Open", variant: "bg-yellow-500/10 text-yellow-600" },
  overdue: { label: "Overdue", variant: "bg-red-500/10 text-red-600" },
  draft: { label: "Draft", variant: "bg-muted text-muted-foreground" },
  inprogress: { label: "In progress", variant: "bg-blue-500/10 text-blue-600" },
  completed: { label: "Completed", variant: "bg-green-500/10 text-green-600" },
  notstarted: { label: "Not started", variant: "bg-muted text-muted-foreground" },
  pending: { label: "Pending", variant: "bg-yellow-500/10 text-yellow-600" },
  accepted: { label: "Accepted", variant: "bg-green-500/10 text-green-600" },
};

interface AccountingBadgeProps {
  status: string;
  className?: string;
}

export function AccountingBadge({ status, className }: AccountingBadgeProps) {
  const config = statusConfig[status as AccountingStatus] || {
    label: status,
    variant: "bg-muted text-muted-foreground",
  };

  return (
    <Badge variant="outline" className={cn("font-medium whitespace-nowrap", config.variant, className)}>
      {config.label}
    </Badge>
  );
}
