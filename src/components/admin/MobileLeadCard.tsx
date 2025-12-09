import { Link } from "react-router-dom";
import { LeadWithProperty } from "@/hooks/useLeads";
import { StatusBadge } from "./StatusBadge";
import { SwipeableCard } from "./SwipeableCard";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  MoreVertical,
  Trash2,
  Mail,
  Phone,
  Building2,
  CheckCircle,
  UserCheck
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface MobileLeadCardProps {
  lead: LeadWithProperty;
  onDelete: (id: string) => void;
  onOpen: (lead: LeadWithProperty) => void;
  onStatusChange: (lead: LeadWithProperty, status: string) => void;
}

export function MobileLeadCard({ lead, onDelete, onOpen, onStatusChange }: MobileLeadCardProps) {
  const rightActions = [
    {
      icon: <Trash2 className="h-5 w-5" />,
      label: "Delete",
      onClick: () => onDelete(lead.id),
      className: "bg-destructive"
    }
  ];

  const leftActions = [
    ...(lead.status !== "CONTACTED" ? [{
      icon: <Phone className="h-5 w-5" />,
      label: "Contacted",
      onClick: () => onStatusChange(lead, "CONTACTED"),
      className: "bg-blue-500"
    }] : []),
    ...(lead.status !== "CONVERTED" ? [{
      icon: <CheckCircle className="h-5 w-5" />,
      label: "Convert",
      onClick: () => onStatusChange(lead, "CONVERTED"),
      className: "bg-green-500"
    }] : [])
  ];

  return (
    <SwipeableCard leftActions={leftActions} rightActions={rightActions}>
      <div 
        className="border border-border/50 rounded-xl p-4 space-y-3 active:bg-muted/50 transition-colors"
        onClick={() => onOpen(lead)}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="font-medium text-foreground">{lead.full_name}</p>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-sm text-muted-foreground">
              {lead.email && (
                <a 
                  href={`mailto:${lead.email}`} 
                  className="flex items-center gap-1 hover:text-primary"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Mail className="h-3 w-3" />
                  <span className="truncate max-w-[120px]">{lead.email}</span>
                </a>
              )}
              {lead.phone_number && (
                <a 
                  href={`tel:${lead.phone_number}`} 
                  className="flex items-center gap-1 hover:text-primary"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Phone className="h-3 w-3" />
                  {lead.phone_number}
                </a>
              )}
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onOpen(lead)}>
                View Details
              </DropdownMenuItem>
              {lead.email && (
                <DropdownMenuItem asChild>
                  <a href={`mailto:${lead.email}`}>
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email
                  </a>
                </DropdownMenuItem>
              )}
              {lead.phone_number && (
                <DropdownMenuItem asChild>
                  <a href={`tel:${lead.phone_number}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call
                  </a>
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onStatusChange(lead, "CONTACTED")}>
                Mark as Contacted
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onStatusChange(lead, "QUALIFIED")}>
                Mark as Qualified
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onStatusChange(lead, "CONVERTED")}>
                Mark as Converted
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => onDelete(lead.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {lead.properties && (
          <div 
            className="flex items-center gap-2 p-2 rounded-lg bg-muted/30 text-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <Building2 className="h-4 w-4 text-primary shrink-0" />
            <Link
              to={`/properties/${lead.properties.slug}`}
              target="_blank"
              className="text-primary hover:underline truncate"
            >
              {lead.properties.title}
            </Link>
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div onClick={(e) => e.stopPropagation()}>
            <StatusBadge status={lead.status as "NEW" | "IN_PROGRESS" | "CONTACTED" | "QUALIFIED" | "NOT_INTERESTED" | "CONVERTED"} />
          </div>
          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(lead.created_at), { addSuffix: true })}
          </span>
        </div>
      </div>
    </SwipeableCard>
  );
}