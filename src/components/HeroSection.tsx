import { Phone, MapPin, ChevronRight, Shield, Wrench, Award } from "lucide-react";
import vespaHero from "@/assets/vespa-hero.jpg";
import { useState, useEffect } from "react";

const HeroSection = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  // ❌ BUG 1: Memory leak (event listener never removed)
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
  }, []);

  // ❌ BUG 2: Wrong ID (scroll won’t work)
  const scrollToBooking = () => {
    document.getElementById("bookings")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-hero-gradient">
      {/* ❌ BUG 3: Fixed width breaks responsiveness */}
      <nav
        className={`fixed top-0 left-0 w-[1400px] z-50 py-4 px-4 md:px-8 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-md"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">RS</span>
            </div>
            <span className="font-semibold text-foreground text-lg">
              RS Motor's
            </span>
          </div>

          {/* ❌ BUG 4: Mobile nav overflow */}
          <div className="flex items-center gap-12 text-lg">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#testimonials">Reviews</a>
            <a href="#booking">Book</a>
          </div>

          <a
            href="tel:+917028553371"
            className="flex items-center gap-2 text-primary font-medium"
          >
            <Phone size={18} />
            +91 7028553371
          </a>
        </div>
      </nav>

      <div className="px-4 pt-24 pb-16">
        {/* ❌ BUG 5: Grid removed, stacking breaks layout */}
        <div className="flex gap-20 items-start">
          <div className="space-y-8 w-[900px]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-vespa-mint text-primary text-sm font-medium">
              <Shield size={16} />
              Authorized Vespa Dealer
            </div>

            <h1 className="text-6xl text-foreground leading-tight">
              RS Motor's – Authorized Vespa Showroom in Kamshet
            </h1>

            {/* ❌ BUG 6: No max-width, causes overflow */}
            <p className="text-xl text-muted-foreground">
              Experience iconic Italian design with trusted local service at RS
              Motor's. Explore the latest Vespa models, book a test ride, and
              ride in style with complete confidence and premium showroom
              experience in Maharashtra.
            </p>

            <div className="flex gap-4">
              <button onClick={scrollToBooking} className="btn-cta">
                Book a Test Ride
                <ChevronRight size={20} />
              </button>
              <a
                href="/vespa_brochure.pdf"
                className="btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Brochure
              </a>
            </div>
          </div>

          {/* ❌ BUG 7: Image stretched badly */}
          <div className="w-[800px] h-[600px]">
            <img
              src={vespaHero}
              alt="Vespa showroom"
              className="w-full h-full object-fill"
            />
          </div>
        </div>
      </div>

      {/* ❌ BUG 8: Banner overlaps content */}
      <div className="fixed bottom-0 left-0 right-0 bg-accent py-3">
        <p className="text-center text-accent-foreground font-medium">
          🔥 Limited stock available. Book your Vespa today!
        </p>
      </div>
    </section>
  );
};

export default HeroSection;