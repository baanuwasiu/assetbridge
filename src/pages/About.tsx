import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle2, Users, Globe, Award, TrendingUp } from "lucide-react";

const stats = [
  { value: "20+", label: "Years Experience", icon: Award },
  { value: "500+", label: "Properties Sold", icon: TrendingUp },
  { value: "15+", label: "Countries", icon: Globe },
  { value: "50+", label: "Expert Agents", icon: Users },
];

const values = [
  {
    title: "Excellence",
    description:
      "We strive for excellence in every interaction, ensuring our clients receive nothing but the best service and properties.",
  },
  {
    title: "Integrity",
    description:
      "Transparency and honesty are at the core of our business. We build trust through ethical practices and clear communication.",
  },
  {
    title: "Innovation",
    description:
      "We embrace cutting-edge technology and innovative marketing strategies to give our clients a competitive edge.",
  },
  {
    title: "Client Focus",
    description:
      "Your goals are our priority. We listen, understand, and deliver tailored solutions that exceed expectations.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-accent blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 rounded-full bg-accent blur-3xl" />
        </div>
        <div className="container-luxury relative">
          <div className="max-w-3xl">
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              About Us
            </span>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">
              Redefining Luxury Real Estate
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              AssetBridge is a premier luxury real estate agency dedicated to
              connecting discerning clients with exceptional properties
              worldwide. With over two decades of experience, we've established
              ourselves as trusted advisors in the global property market.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="container-luxury">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <stat.icon className="h-8 w-8 mx-auto text-accent mb-3" />
                <div className="text-4xl font-display font-bold text-primary-foreground">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-primary-foreground/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-28">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800"
                  alt="AssetBridge office"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-gold max-w-xs">
                <p className="font-display text-lg font-semibold italic">
                  "Excellence is not a destination, it's a continuous journey."
                </p>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
                Building Dreams Since 2003
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded with a vision to transform the luxury real estate
                  experience, AssetBridge has grown from a boutique agency to an
                  internationally recognized name in premium property services.
                </p>
                <p>
                  Our journey began with a simple belief: that every client
                  deserves personalized attention, market expertise, and access
                  to the world's most exceptional properties. This philosophy
                  continues to guide us today.
                </p>
                <p>
                  Over the years, we've had the privilege of helping thousands
                  of clients find their dream homes, make strategic investments,
                  and build lasting wealth through real estate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-luxury">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
              What Drives Us
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="p-6 bg-card rounded-xl border border-border animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container-luxury text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Work With Us?
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-10">
            Whether you're buying, selling, or investing, our team is ready to
            provide the exceptional service you deserve.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="gold" size="xl" asChild>
              <Link to="/contact">Get in Touch</Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <Link to="/properties">Browse Properties</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
