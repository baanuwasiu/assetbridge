import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/property/PropertyCard";
import { getPropertyBySlug, getPublishedProperties } from "@/data/mockProperties";
import {
  Bed,
  Bath,
  Maximize,
  MapPin,
  Calendar,
  Car,
  Sofa,
  ChevronLeft,
  Share2,
  Heart,
  Phone,
  Mail,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function PropertyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const property = getPropertyBySlug(slug || "");
  const { toast } = useToast();
  const [activeImage, setActiveImage] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-32 pb-20">
          <div className="container-luxury text-center">
            <h1 className="text-4xl font-display font-bold text-foreground mb-4">
              Property Not Found
            </h1>
            <p className="text-muted-foreground mb-8">
              The property you're looking for doesn't exist or has been removed.
            </p>
            <Button asChild>
              <Link to="/properties">Browse All Properties</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const formatPrice = () => {
    if (property.priceLabel === "PRICE_ON_REQUEST") return "Price on Request";
    const price = property.price?.toLocaleString() ?? "0";
    const frequency =
      property.paymentFrequency === "PER_MONTH"
        ? "/month"
        : property.paymentFrequency === "PER_YEAR"
        ? "/year"
        : "";
    return `$${price}${frequency}`;
  };

  const similarProperties = getPublishedProperties()
    .filter((p) => p.id !== property.id && p.propertyType === property.propertyType)
    .slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inquiry Sent!",
      description: "We'll get back to you as soon as possible.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24">
        {/* Breadcrumb */}
        <div className="container-luxury py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link
              to="/properties"
              className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to Properties
            </Link>
          </div>
        </div>

        {/* Image Gallery */}
        <section className="pb-8">
          <div className="container-luxury">
            <div className="grid lg:grid-cols-3 gap-4">
              {/* Main Image */}
              <div className="lg:col-span-2 aspect-[16/10] rounded-xl overflow-hidden">
                <img
                  src={property.mainImage}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Side Images */}
              <div className="hidden lg:grid grid-rows-2 gap-4">
                <div className="aspect-[16/9] rounded-xl overflow-hidden bg-secondary">
                  <img
                    src={property.mainImage}
                    alt={property.title}
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
                <div className="aspect-[16/9] rounded-xl overflow-hidden bg-secondary relative">
                  <img
                    src={property.mainImage}
                    alt={property.title}
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-charcoal/60 flex items-center justify-center">
                    <span className="text-primary-foreground font-medium">
                      View Gallery
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Property Content */}
        <section className="py-8">
          <div className="container-luxury">
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Header */}
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="badge-luxury bg-accent text-accent-foreground">
                      {property.listingType.replace("_", " ")}
                    </span>
                    <span className="badge-luxury bg-secondary text-secondary-foreground">
                      {property.propertyType}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Ref: {property.referenceCode}
                    </span>
                  </div>
                  <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
                    {property.title}
                  </h1>
                  <div className="flex items-center gap-2 mt-3 text-muted-foreground">
                    <MapPin className="h-5 w-5 text-accent" />
                    <span>
                      {property.location.area
                        ? `${property.location.area}, `
                        : ""}
                      {property.location.city}, {property.location.state},{" "}
                      {property.location.country}
                    </span>
                  </div>
                </div>

                {/* Price on Mobile */}
                <div className="lg:hidden p-6 bg-card rounded-xl border border-border">
                  <div className="text-3xl font-display font-bold text-accent">
                    {formatPrice()}
                  </div>
                  {property.priceLabel === "NEGOTIABLE" && (
                    <span className="text-sm text-muted-foreground">
                      Negotiable
                    </span>
                  )}
                </div>

                {/* Key Details */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {property.bedrooms !== undefined && (
                    <div className="p-4 bg-secondary rounded-lg text-center">
                      <Bed className="h-6 w-6 mx-auto text-accent mb-2" />
                      <div className="font-semibold text-foreground">
                        {property.bedrooms}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Bedrooms
                      </div>
                    </div>
                  )}
                  {property.bathrooms !== undefined && (
                    <div className="p-4 bg-secondary rounded-lg text-center">
                      <Bath className="h-6 w-6 mx-auto text-accent mb-2" />
                      <div className="font-semibold text-foreground">
                        {property.bathrooms}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Bathrooms
                      </div>
                    </div>
                  )}
                  {property.totalArea !== undefined && (
                    <div className="p-4 bg-secondary rounded-lg text-center">
                      <Maximize className="h-6 w-6 mx-auto text-accent mb-2" />
                      <div className="font-semibold text-foreground">
                        {property.totalArea}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {property.areaUnit?.toLowerCase() || "sqm"}
                      </div>
                    </div>
                  )}
                  {property.parkingSpaces !== undefined && (
                    <div className="p-4 bg-secondary rounded-lg text-center">
                      <Car className="h-6 w-6 mx-auto text-accent mb-2" />
                      <div className="font-semibold text-foreground">
                        {property.parkingSpaces}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Parking
                      </div>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div>
                  <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                    Description
                  </h2>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {property.description}
                  </p>
                </div>

                {/* Additional Details */}
                <div className="grid sm:grid-cols-2 gap-6">
                  {property.yearBuilt && (
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-accent" />
                      <div>
                        <div className="text-sm text-muted-foreground">
                          Year Built
                        </div>
                        <div className="font-medium text-foreground">
                          {property.yearBuilt}
                        </div>
                      </div>
                    </div>
                  )}
                  {property.furnishing && (
                    <div className="flex items-center gap-3">
                      <Sofa className="h-5 w-5 text-accent" />
                      <div>
                        <div className="text-sm text-muted-foreground">
                          Furnishing
                        </div>
                        <div className="font-medium text-foreground">
                          {property.furnishing.replace("_", " ")}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Amenities */}
                {property.amenities && property.amenities.length > 0 && (
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                      Amenities
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {property.amenities.map((amenity) => (
                        <div
                          key={amenity}
                          className="flex items-center gap-2 text-muted-foreground"
                        >
                          <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Features */}
                {property.features && property.features.length > 0 && (
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                      Features
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {property.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 text-muted-foreground"
                        >
                          <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-28 space-y-6">
                  {/* Price Card */}
                  <div className="hidden lg:block p-6 bg-card rounded-xl border border-border shadow-soft">
                    <div className="text-3xl font-display font-bold text-accent">
                      {formatPrice()}
                    </div>
                    {property.priceLabel === "NEGOTIABLE" && (
                      <span className="text-sm text-muted-foreground">
                        Negotiable
                      </span>
                    )}
                    <div className="flex gap-3 mt-6">
                      <Button variant="outline" size="icon">
                        <Heart className="h-5 w-5" />
                      </Button>
                      <Button variant="outline" size="icon">
                        <Share2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>

                  {/* Contact Form */}
                  <div className="p-6 bg-card rounded-xl border border-border shadow-soft">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                      Interested in this property?
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <input
                          type="text"
                          placeholder="Your Name"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="input-luxury"
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          placeholder="Email Address"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="input-luxury"
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="input-luxury"
                        />
                      </div>
                      <div>
                        <textarea
                          placeholder={`I'm interested in ${property.title}`}
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            })
                          }
                          className="input-luxury resize-none"
                        />
                      </div>
                      <Button type="submit" variant="gold" className="w-full">
                        Send Inquiry
                      </Button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-border space-y-3">
                      <a
                        href="tel:+1234567890"
                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Phone className="h-5 w-5 text-accent" />
                        +1 (234) 567-890
                      </a>
                      <a
                        href="mailto:hello@centrepoint.com"
                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Mail className="h-5 w-5 text-accent" />
                        hello@centrepoint.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <section className="py-16 bg-secondary">
            <div className="container-luxury">
              <h2 className="font-display text-3xl font-bold text-foreground mb-8">
                Similar Properties
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {similarProperties.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
