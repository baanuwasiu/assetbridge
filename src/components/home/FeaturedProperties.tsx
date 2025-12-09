import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/property/PropertyCard";
import { getFeaturedProperties } from "@/data/mockProperties";

export function FeaturedProperties() {
  const properties = getFeaturedProperties().slice(0, 6);

  return (
    <section id="featured-properties" className="py-20 lg:py-28 bg-background">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="animate-slide-up">
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Featured Listings
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Exceptional Properties
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl">
              Hand-picked selection of our finest properties, each representing
              the pinnacle of luxury living.
            </p>
          </div>
          <Button variant="outline" size="lg" asChild className="w-fit">
            <Link to="/properties">
              View All Properties
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {properties.map((property, index) => (
            <div
              key={property.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <PropertyCard property={property} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
