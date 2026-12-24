import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  Building2,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["Garki Area, Abuja - FCT", "Nigeria"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+234 803 156 0865"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["hello@assetbridge.com", "sales@assetbridge.com"],
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 4:00 PM"],
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    preferredContact: "email",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent!",
      description:
        "Thank you for contacting us. We'll get back to you within 24 hours.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      preferredContact: "email",
    });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container-luxury">
          <div className="max-w-3xl">
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Contact Us
            </span>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-foreground">
              Let's Start a Conversation
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Whether you're looking to buy, sell, or simply have questions
              about the market, our team is here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-24">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-6">
                  Get in Touch
                </h2>
                <div className="space-y-6">
                  {contactInfo.map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                        <item.icon className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground mb-1">
                          {item.title}
                        </h3>
                        {item.lines.map((line) => (
                          <p key={line} className="text-sm text-muted-foreground">
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="p-6 bg-secondary rounded-xl">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Quick Links
                </h3>
                <div className="space-y-3">
                  <a
                    href="/properties"
                    className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors"
                  >
                    <Building2 className="h-5 w-5" />
                    Browse Properties
                  </a>
                  <a
                    href="https://wa.me/2348031560865"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors"
                  >
                    <MessageSquare className="h-5 w-5" />
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-card p-8 lg:p-10 rounded-2xl border border-border shadow-soft">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
                  Send Us a Message
                </h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and we'll get back to you as soon as
                  possible.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="label-luxury">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="input-luxury"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="label-luxury">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="input-luxury"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="label-luxury">Phone Number</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="input-luxury"
                        placeholder="+1 (234) 567-890"
                      />
                    </div>
                    <div>
                      <label className="label-luxury">Subject *</label>
                      <select
                        required
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="input-luxury"
                      >
                        <option value="">Select a subject</option>
                        <option value="buying">Buying a Property</option>
                        <option value="selling">Selling a Property</option>
                        <option value="renting">Renting a Property</option>
                        <option value="valuation">Property Valuation</option>
                        <option value="investment">Investment Advice</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="label-luxury">
                      Preferred Contact Method
                    </label>
                    <div className="flex gap-6">
                      {["email", "phone", "whatsapp"].map((method) => (
                        <label
                          key={method}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="preferredContact"
                            value={method}
                            checked={formData.preferredContact === method}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                preferredContact: e.target.value,
                              })
                            }
                            className="w-4 h-4 text-accent"
                          />
                          <span className="text-sm text-foreground capitalize">
                            {method}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="label-luxury">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="input-luxury resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 bg-secondary relative">
        <iframe
          title="AssetBridge office location — Garki, Abuja"
          src="https://www.openstreetmap.org/export/embed.html?bbox=7.475%2C9.020%2C7.515%2C9.050&layer=mapnik&marker=9.0350%2C7.4951"
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a
          href="https://www.openstreetmap.org/?mlat=9.0350&mlon=7.4951#map=15/9.0350/7.4951"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 bg-card/95 backdrop-blur px-4 py-2 rounded-lg shadow-soft text-sm font-medium text-foreground hover:text-accent transition-colors flex items-center gap-2"
        >
          <MapPin className="h-4 w-4 text-accent" />
          Open in Maps
        </a>
      </section>

      <Footer />
    </div>
  );
}
