import { Link } from "react-router-dom";
import { Building2, Home, Building, Landmark, ArrowUpRight } from "lucide-react";

const categories = [
  {
    icon: Home,
    title: "Residential",
    description: "Luxury homes and apartments for discerning buyers",
    href: "/properties?propertyType=HOUSE",
    count: "120+",
  },
  {
    icon: Building2,
    title: "Penthouses",
    description: "Exclusive sky-high living with panoramic views",
    href: "/properties?propertyType=PENTHOUSE",
    count: "45+",
  },
  {
    icon: Building,
    title: "Commercial",
    description: "Premium office spaces and retail properties",
    href: "/properties?propertyType=COMMERCIAL",
    count: "80+",
  },
  {
    icon: Landmark,
    title: "Off-Plan",
    description: "Invest in tomorrow's landmark developments",
    href: "/properties?listingType=OFF_PLAN",
    count: "30+",
  },
];

export function CategoryHighlights() {
  return (
    <section className="py-20 lg:py-28 bg-secondary">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-12 animate-slide-up">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Browse By Category
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Find Your Perfect Space
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Whether you're looking for a family home, an investment property, or
            a commercial space, we have the perfect match for you.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.title}
              to={category.href}
              className="group relative p-8 bg-card rounded-xl border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-medium animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <category.icon className="h-7 w-7 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {category.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {category.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-accent">
                  {category.count} Properties
                </span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
