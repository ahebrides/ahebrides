import { useFadeIn } from "@/hooks/useFadeIn";
import HeroSection from "@/components/HeroSection";
import ContradictionSection from "@/components/ContradictionSection";
import ServicesSection from "@/components/ServicesSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import StudioSection from "@/components/StudioSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import SiteNav from "@/components/SiteNav";
import { useScrollToHash } from "@/hooks/useScrollToHash";

const Index = () => {
  const containerRef = useFadeIn();
  useScrollToHash();

  return (
    <div ref={containerRef} className="relative bg-background">
      <SiteNav variant="overlay" />
      <main>
        <HeroSection />
        <div className="fade-in-section"><ContradictionSection /></div>
        <div className="fade-in-section"><ServicesSection /></div>
        <div className="fade-in-section"><CaseStudiesSection /></div>
        <div className="fade-in-section"><StudioSection /></div>
        <div className="fade-in-section"><ContactSection /></div>
      </main>
      <FooterSection />
    </div>
  );
};

export default Index;
