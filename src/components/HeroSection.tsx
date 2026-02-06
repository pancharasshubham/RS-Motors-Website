import { Phone, MapPin, ChevronRight, Shield, Wrench, Award } from "lucide-react";
import vespaHero from "@/assets/vespa-hero.jpg";
import { useState, useEffect } from "react";

const HeroSection = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen bg-hero-gradient overflow-hidden">
      {/* Navigation - Fixed */}
      <nav className={`fixed top-0 left-0 w-full z-50 py-4 px-4 md:px-8 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md shadow-md' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">RS</span>
            </div>
            <span className="font-semibold text-foreground text-lg">RS Motor's</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">Services</a>
            <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">Reviews</a>
            <a href="#booking" className="text-muted-foreground hover:text-foreground transition-colors">Book</a>
          </div>
          <a href="tel:+917028553371" className="hidden md:flex items-center gap-2 text-primary font-medium">
            <Phone size={18} />
            +91 7028553371
          </a>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-24 md:pt-32 pb-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-8rem)]">
          {/* Content */}
          <div className="space-y-6 md:space-y-8 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-vespa-mint text-primary text-sm font-medium">
              <Shield size={16} />
              Authorized Vespa Dealer
            </div>
            
            <h1 className="heading-display text-foreground">
              RS Motor's – Authorized Vespa Showroom in Kamshet
            </h1>
            
            <p className="text-body text-muted-foreground max-w-xl">
              Experience iconic Italian design with trusted local service at RS Motor's. 
              Explore the latest Vespa models, book a test ride, and ride in style.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={scrollToBooking} className="btn-cta">
                Book a Test Ride
                <ChevronRight size={20} />
              </button>
              <a 
                href="#" 
                className="btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Brochure download coming soon!');
                }}
              >
                Download Brochure
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Award className="text-primary" size={20} />
                <span>Official Dealer</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="text-primary" size={20} />
                <span>Genuine Parts</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Wrench className="text-primary" size={20} />
                <span>Warranty Support</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in lg:order-last">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img 
                src={vespaHero} 
                alt="Mint green Vespa scooter showcasing Italian design elegance at RS Motor's showroom in Kamshet" 
                className="w-full h-auto object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-card rounded-2xl p-4 md:p-5 shadow-card animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                  <MapPin className="text-accent-foreground" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Visit Us</p>
                  <p className="text-muted-foreground text-xs">Kamshet, Maharashtra</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Urgency banner */}
      <div className="absolute bottom-0 left-0 right-0 bg-accent py-3">
        <p className="text-center text-accent-foreground text-sm md:text-base font-medium">
          🔥 Limited stock available. Book your Vespa today!
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
