import {
  Phone,
  MapPin,
  ChevronRight,
  Shield,
  Wrench,
  Award,
  Menu,
  X,
} from "lucide-react";
import vespaHero from "@/assets/vespa-hero.jpg";
import { useState, useEffect } from "react";

const HeroSection = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToBooking = () => {
    document.getElementById("booking")?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false);
  };

  return (
    <section className="relative min-h-screen bg-hero-gradient overflow-hidden">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 py-4 px-4 md:px-8 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-md"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                RS
              </span>
            </div>
            <span className="font-semibold text-foreground text-lg">
              RS Motor's
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </a>
            <a
              href="#services"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Services
            </a>
            <a
              href="#testimonials"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Reviews
            </a>
            <a
              href="#booking"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Book
            </a>
          </div>

          {/* Phone */}
          <a
            href="tel:+917028553371"
            className="hidden md:flex items-center gap-2 text-primary font-medium"
          >
            <Phone size={18} />
            +91 7028553371
          </a>

          {/* Mobile Burger */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 bg-card rounded-xl shadow-lg p-6">
            <div className="flex flex-col space-y-4 text-foreground">
              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="block py-2 border-b border-border hover:text-primary transition-colors"
              >
                About
              </a>

              <a
                href="#services"
                onClick={() => setMenuOpen(false)}
                className="block py-2 border-b border-border hover:text-primary transition-colors"
              >
                Services
              </a>

              <a
                href="#testimonials"
                onClick={() => setMenuOpen(false)}
                className="block py-2 border-b border-border hover:text-primary transition-colors"
              >
                Reviews
              </a>

              <a
                href="#booking"
                onClick={scrollToBooking}
                className="block py-2 hover:text-primary transition-colors"
              >
                Book
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-28 md:pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text Section */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-vespa-mint text-primary text-sm font-medium">
              <Shield size={16} />
              Authorized Vespa Dealer
            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
              RS Motor's – Authorized Vespa Showroom in Kamshet
            </h1>

            <p className="text-muted-foreground max-w-xl leading-relaxed">
              Experience iconic Italian design with trusted local service at
              RS Motor's. Explore the latest Vespa models, book a test ride,
              and ride in style.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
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

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Award className="text-primary" size={20} />
                Official Dealer
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="text-primary" size={20} />
                Genuine Parts
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Wrench className="text-primary" size={20} />
                Warranty Support
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src={vespaHero}
                alt="Vespa showroom"
                className="w-full h-auto object-cover"
                loading="eager"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="font-semibold text-sm">Visit Us</p>
                  <p className="text-xs text-muted-foreground">
                    Kamshet, Maharashtra
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Banner (Now Properly Positioned) */}
      <div className="bg-accent py-3 text-center text-accent-foreground font-medium">
        🔥 Limited stock available. Book your Vespa today!
      </div>
    </section>
  );
};

export default HeroSection;