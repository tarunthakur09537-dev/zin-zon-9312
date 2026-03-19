import HeroSection from "@/sections/HeroSection";
import PainSection from "@/sections/PainSection";
import HowItWorksSection from "@/sections/HowItWorksSection";
import IngredientsSection from "@/sections/IngredientsSection";
import ReviewsSection from "@/sections/ReviewsSection";
import TrustSection from "@/sections/TrustSection";
import OfferSection from "@/sections/OfferSection";
import FAQSection from "@/sections/FAQSection";
import FinalCTASection from "@/sections/FinalCTASection";
import FloatingButtons from "@/components/FloatingButtons";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0d4a2a]/95 backdrop-blur-sm border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/zinzon-bottle.webp" alt="Zinzon" className="w-8 h-8 object-contain" />
          <span className="text-white font-extrabold text-xl tracking-tight">
            Zin<span className="text-[#ff6b35]">zon</span>
          </span>
          <span className="text-green-300 text-xs border border-green-500/30 rounded-full px-2 py-0.5 ml-1">Pain Relief Oil</span>
        </div>
        <a
          href="https://www.sanjeevnionlineshop.com/checkout/onepage"
          className="hidden sm:inline-flex items-center gap-2 bg-[#ff6b35] hover:bg-[#e55a28] text-white font-bold text-sm px-5 py-2.5 rounded-xl transition-colors"
        >
          🛒 Order Now — COD
        </a>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/zinzon-bottle.webp" alt="Zinzon" className="w-8 h-8 object-contain" />
            <span className="text-white font-extrabold text-lg">Zinzon Pain Relief Oil</span>
          </div>
          <div className="text-sm text-center">
            © 2025 Zinzon. All rights reserved. · 100% Ayurvedic · Made in India 🇮🇳
          </div>
          <div className="flex gap-4 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="https://wa.me/918853515351" target="_blank" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        <p className="text-xs text-gray-500 text-center mt-6">
          Disclaimer: This product is not intended to diagnose, treat, cure, or prevent any disease. Results may vary. Always consult a physician for medical advice.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <PainSection />
        <HowItWorksSection />
        <IngredientsSection />
        <TrustSection />
        <ReviewsSection />
        <OfferSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
