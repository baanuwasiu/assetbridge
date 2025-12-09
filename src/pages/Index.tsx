import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { CategoryHighlights } from "@/components/home/CategoryHighlights";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header transparent />
      <main>
        <HeroSection />
        <FeaturedProperties />
        <CategoryHighlights />
        <AboutTeaser />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
