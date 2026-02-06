import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BookingSection from "@/components/BookingSection";
import FooterSection from "@/components/FooterSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import StickyMobileCTA from "@/components/StickyMobileCTA";

const Index = () => {
  return (
    <main className="min-h-screen pt-16">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <BookingSection />
      <FooterSection />
      <WhatsAppButton />
      <StickyMobileCTA />
    </main>
  );
};

export default Index;
