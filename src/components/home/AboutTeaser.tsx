import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights = [
  "International portfolio spanning 15+ countries",
  "Dedicated team of luxury property specialists",
  "Comprehensive market analysis and valuation",
  "Seamless transaction support from start to finish",
];

export function AboutTeaser() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Grid */}
          <div className="relative animate-slide-in-left">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[4/5] rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800"
                    alt="Luxury property exterior"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600"
                    alt="Modern interior design"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="pt-8 space-y-4">
                <div className="aspect-square rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=600"
                    alt="Luxury pool area"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/5] rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800"
                    alt="Contemporary architecture"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground px-6 py-4 rounded-xl shadow-gold">
              <div className="text-3xl font-display font-bold">20+</div>
              <div className="text-sm font-medium">Years Experience</div>
            </div>
          </div>

          {/* Content */}
          <div className="animate-slide-up">
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Your Trusted Partner in Luxury Real Estate
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              CentrePoint brings together decades of expertise in the luxury
              property market. Our team of specialists is dedicated to finding
              you exceptional properties that match your unique lifestyle and
              investment goals.
            </p>

            {/* Highlights */}
            <ul className="mt-8 space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-10">
              <Button variant="default" size="lg" asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
