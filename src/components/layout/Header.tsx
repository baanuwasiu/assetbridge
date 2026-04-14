import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Properties", href: "/properties" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

interface HeaderProps {
  transparent?: boolean;
}

export function Header({ transparent = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial scroll position
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  // Show solid background if scrolled OR if not transparent mode
  const showSolidBg = isScrolled || !transparent;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        showSolidBg
          ? "bg-background/90 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-black/5 dark:shadow-black/20"
          : "bg-transparent backdrop-blur-none border-b border-transparent shadow-none"
      )}
    >
      <nav className="container-luxury">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span
              className={cn(
                "text-2xl font-display font-bold tracking-tight transition-colors duration-300",
                showSolidBg ? "text-primary" : "text-primary-foreground"
              )}
            >
              Centre<span className="text-accent">Point</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "relative text-sm font-medium transition-colors duration-200",
                  showSolidBg
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-primary-foreground/90 hover:text-primary-foreground",
                  isActive(item.href) &&
                    (showSolidBg
                      ? "text-foreground"
                      : "text-primary-foreground"),
                  "after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full",
                  isActive(item.href) && "after:w-full"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex lg:items-center lg:gap-4">
            <a
              href="tel:+2348031560865"
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors",
                showSolidBg
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-primary-foreground/90 hover:text-primary-foreground"
              )}
            >
              <Phone className="h-4 w-4" />
              +234 803 156 0865
            </a>
            <Button
              variant={showSolidBg ? "gold" : "hero"}
              size="default"
              asChild
            >
              <Link to="/contact">Book Viewing</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X
                className={cn(
                  "h-6 w-6 transition-colors duration-300",
                  showSolidBg ? "text-foreground" : "text-primary-foreground"
                )}
              />
            ) : (
              <Menu
                className={cn(
                  "h-6 w-6 transition-colors duration-300",
                  showSolidBg ? "text-foreground" : "text-primary-foreground"
                )}
              />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden animate-fade-in">
            <div className="bg-card rounded-lg shadow-medium mt-2 p-4 border border-border">
              <div className="space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "block px-4 py-3 rounded-md text-base font-medium transition-colors",
                      isActive(item.href)
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <Button variant="gold" className="w-full" asChild>
                  <Link to="/contact">Book Viewing</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
