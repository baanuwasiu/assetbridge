import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-primary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container-luxury relative">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-accent font-medium text-sm uppercase tracking-wider mb-4">
            Get Started Today
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight">
            Ready to Find Your
            <span className="block text-accent mt-2">Perfect Property?</span>
          </h2>
          <p className="mt-6 text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            Our expert team is ready to help you navigate the luxury real estate
            market. Schedule a consultation or browse our curated collection
            today.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="gold" size="xl" asChild>
              <Link to="/contact">
                <Phone className="h-5 w-5 mr-2" />
                Schedule Consultation
              </Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <a href="mailto:hello@centrepoint.com">
                <Mail className="h-5 w-5 mr-2" />
                Email Us
              </a>
            </Button>
          </div>

          {/* Contact Info */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-primary-foreground/60">
            <a
              href="tel:+2348031560865"
              className="flex items-center gap-2 hover:text-primary-foreground transition-colors"
            >
              <Phone className="h-5 w-5" />
              +234 803 156 0865
            </a>
            <a
              href="mailto:hello@centrepoint.com"
              className="flex items-center gap-2 hover:text-primary-foreground transition-colors"
            >
              <Mail className="h-5 w-5" />
              hello@centrepoint.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
