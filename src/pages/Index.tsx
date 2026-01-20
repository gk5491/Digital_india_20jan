import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import StorySection from '@/components/StorySection';
import PortfolioSection from '@/components/PortfolioSection';
import PackageSection from '@/components/PackageSection';
import RulesSection from '@/components/RulesSection';
import FAQSection from '@/components/FAQSection';
import PurchaseSection from '@/components/PurchaseSection';
import Footer from '@/components/Footer';

const Index = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden relative">
      {/* SEO Meta would be handled by react-helmet or similar */}
      <HeroSection />
      <StorySection />
      <PortfolioSection />
      <PackageSection />
      <RulesSection />
      <FAQSection />
      <PurchaseSection />
      <Footer />

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 p-4 rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-110 hover:bg-primary/90 active:scale-95 border border-primary/20 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    </main>
  );
};

export default Index;
