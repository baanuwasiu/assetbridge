import { Link } from "react-router-dom";
import { PropertyDB, useDeleteProperty, useUpdateProperty } from "@/hooks/useProperties";
import { StatusBadge } from "./StatusBadge";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Building2,
  MoreVertical,
  Pencil,
  Trash2,
  Eye,
  Star,
  StarOff
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface MobilePropertyCardProps {
  property: PropertyDB;
  onDelete: (id: string) => void;
}

export function MobilePropertyCard({ property, onDelete }: MobilePropertyCardProps) {
  const updateProperty = useUpdateProperty();

  const handleToggleFeatured = () => {
    updateProperty.mutate({
      id: property.id,
      featured: !property.featured
    });
  };

  const handleStatusChange = (newStatus: string) => {
    updateProperty.mutate({
      id: property.id,
      status: newStatus,
      published_at: newStatus === "PUBLISHED" ? new Date().toISOString() : property.published_at
    });
  };

  const formatPrice = () => {
    if (!property.price) return "Price on request";
    return formatCurrency(property.price, property.currency || "NGN");
  };

  return (
    <div className="bg-card border border-border/50 rounded-xl p-4 space-y-3">
      <div className="flex gap-3">
        <div className="h-16 w-20 rounded-lg bg-muted overflow-hidden shrink-0">
          {property.main_image ? (
            <img
              src={property.main_image}
              alt={property.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center">
              <Building2 className="h-6 w-6 text-muted-foreground" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground truncate">{property.title}</p>
          <p className="text-sm text-muted-foreground">{property.reference_code}</p>
          <p className="text-sm font-medium text-primary mt-1">{formatPrice()}</p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link to={`/properties/${property.slug}`} target="_blank">
                <Eye className="mr-2 h-4 w-4" />
                View
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to={`/admin/properties/${property.id}`}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {property.status !== "PUBLISHED" && (
              <DropdownMenuItem onClick={() => handleStatusChange("PUBLISHED")}>
                Publish
              </DropdownMenuItem>
            )}
            {property.status !== "DRAFT" && (
              <DropdownMenuItem onClick={() => handleStatusChange("DRAFT")}>
                Move to Draft
              </DropdownMenuItem>
            )}
            {property.status !== "ARCHIVED" && (
              <DropdownMenuItem onClick={() => handleStatusChange("ARCHIVED")}>
                Archive
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              onClick={() => onDelete(property.id)}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      
      <div className="flex items-center justify-between pt-2 border-t border-border/50">
        <div className="flex items-center gap-2">
          <StatusBadge status={property.status as "DRAFT" | "PUBLISHED" | "ARCHIVED"} />
          <span className="text-xs text-muted-foreground capitalize">
            {property.listing_type.replace("_", " ").toLowerCase()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleFeatured}
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            {property.featured ? (
              <Star className="h-4 w-4 fill-primary text-primary" />
            ) : (
              <StarOff className="h-4 w-4" />
            )}
          </button>
          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(property.updated_at), { addSuffix: true })}
          </span>
        </div>
      </div>
    </div>
  );
}
