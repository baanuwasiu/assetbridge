import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusType = 
  | "DRAFT" | "PUBLISHED" | "ARCHIVED"
  | "NEW" | "IN_PROGRESS" | "CONTACTED" | "QUALIFIED" | "NOT_INTERESTED" | "CONVERTED"
  | "AVAILABLE" | "UNDER_OFFER" | "SOLD" | "RENTED" | "COMING_SOON";

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; variant: string }> = {
  // Property status
  DRAFT: { label: "Draft", variant: "bg-muted text-muted-foreground" },
  PUBLISHED: { label: "Published", variant: "bg-green-500/10 text-green-600" },
  ARCHIVED: { label: "Archived", variant: "bg-gray-500/10 text-gray-600" },
  
  // Lead status
  NEW: { label: "New", variant: "bg-blue-500/10 text-blue-600" },
  IN_PROGRESS: { label: "In Progress", variant: "bg-yellow-500/10 text-yellow-600" },
  CONTACTED: { label: "Contacted", variant: "bg-purple-500/10 text-purple-600" },
  QUALIFIED: { label: "Qualified", variant: "bg-green-500/10 text-green-600" },
  NOT_INTERESTED: { label: "Not Interested", variant: "bg-gray-500/10 text-gray-600" },
  CONVERTED: { label: "Converted", variant: "bg-primary/10 text-primary" },
  
  // Availability status
  AVAILABLE: { label: "Available", variant: "bg-green-500/10 text-green-600" },
  UNDER_OFFER: { label: "Under Offer", variant: "bg-orange-500/10 text-orange-600" },
  SOLD: { label: "Sold", variant: "bg-red-500/10 text-red-600" },
  RENTED: { label: "Rented", variant: "bg-blue-500/10 text-blue-600" },
  COMING_SOON: { label: "Coming Soon", variant: "bg-purple-500/10 text-purple-600" }
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, variant: "bg-muted text-muted-foreground" };

  return (
    <Badge className={cn("font-medium", config.variant, className)} variant="outline">
      {config.label}
    </Badge>
  );
}
