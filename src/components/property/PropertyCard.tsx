import { Link } from "react-router-dom";
import { Bed, Bath, Maximize, MapPin } from "lucide-react";
import { Property } from "@/types/property";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export function PropertyCard({ property, className }: PropertyCardProps) {
  const formatPrice = (property: Property): string => {
    if (property.priceLabel === "PRICE_ON_REQUEST") {
      return "Price on Request";
    }
    
    const price = property.price?.toLocaleString() ?? "0";
    const frequency = property.paymentFrequency === "PER_MONTH" 
      ? "/month" 
      : property.paymentFrequency === "PER_YEAR"
      ? "/year"
      : property.paymentFrequency === "PER_WEEK"
      ? "/week"
      : "";
    
    return `$${price}${frequency}`;
  };

  const getListingTypeBadge = (type: string) => {
    const styles: Record<string, string> = {
      FOR_SALE: "bg-accent text-accent-foreground",
      FOR_RENT: "bg-info text-primary-foreground",
      LEASE: "bg-charcoal text-primary-foreground",
      OFF_PLAN: "bg-success text-primary-foreground",
    };
    const labels: Record<string, string> = {
      FOR_SALE: "For Sale",
      FOR_RENT: "For Rent",
      LEASE: "Lease",
      OFF_PLAN: "Off-Plan",
    };
    return { style: styles[type] || "", label: labels[type] || type };
  };

  const getAvailabilityBadge = (status: string) => {
    const styles: Record<string, string> = {
      AVAILABLE: "bg-success/10 text-success border-success/20",
      UNDER_OFFER: "bg-warning/10 text-warning border-warning/20",
      SOLD: "bg-destructive/10 text-destructive border-destructive/20",
      RENTED: "bg-info/10 text-info border-info/20",
      COMING_SOON: "bg-accent/10 text-accent border-accent/20",
    };
    const labels: Record<string, string> = {
      AVAILABLE: "Available",
      UNDER_OFFER: "Under Offer",
      SOLD: "Sold",
      RENTED: "Rented",
      COMING_SOON: "Coming Soon",
    };
    return { style: styles[status] || "", label: labels[status] || status };
  };

  const listingBadge = getListingTypeBadge(property.listingType);
  const availabilityBadge = getAvailabilityBadge(property.availabilityStatus);

  return (
    <Link
      to={`/properties/${property.slug}`}
      className={cn("card-luxury group block", className)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.mainImage}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className={cn("badge-luxury", listingBadge.style)}>
            {listingBadge.label}
          </span>
          {property.featured && (
            <span className="badge-luxury bg-accent text-accent-foreground">
              Featured
            </span>
          )}
        </div>
        
        {/* Availability Badge */}
        {property.availabilityStatus !== "AVAILABLE" && (
          <div className="absolute top-4 right-4">
            <span className={cn("badge-luxury border", availabilityBadge.style)}>
              {availabilityBadge.label}
            </span>
          </div>
        )}

        {/* Price Tag */}
        <div className="absolute bottom-4 left-4">
          <span className="text-lg font-display font-bold text-primary-foreground drop-shadow-lg">
            {formatPrice(property)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1 group-hover:text-accent transition-colors duration-200">
          {property.title}
        </h3>
        
        <div className="flex items-center gap-1.5 mt-2 text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="text-sm line-clamp-1">
            {property.location.area ? `${property.location.area}, ` : ""}
            {property.location.city}, {property.location.country}
          </span>
        </div>

        {/* Property Details */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
          {property.bedrooms !== undefined && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Bed className="h-4 w-4" />
              <span className="text-sm">{property.bedrooms} Beds</span>
            </div>
          )}
          {property.bathrooms !== undefined && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Bath className="h-4 w-4" />
              <span className="text-sm">{property.bathrooms} Baths</span>
            </div>
          )}
          {property.totalArea !== undefined && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Maximize className="h-4 w-4" />
              <span className="text-sm">
                {property.totalArea} {property.areaUnit?.toLowerCase() || "sqm"}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
