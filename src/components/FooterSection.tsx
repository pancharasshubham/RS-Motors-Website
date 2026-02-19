import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react";

const FooterSection = () => {
  const quickLinks = [
    { label: "About Us", href: "#about" },
    { label: "Our Services", href: "#services" },
    { label: "Customer Reviews", href: "#testimonials" },
    { label: "Book Test Ride", href: "#booking" }
  ];

  const vespaModels = [
    "Vespa VXL 125",
    "Vespa VXL 150",
    "Vespa Tech 125",
    "Vespa Tech 150",
    "Vespa Qala 125",
    "Vespa Qala 150",
    "Vespa S 125",
    "Vespa S 150",
  ];

  return (
    <footer id="footer" className="bg-foreground text-background">
      {/* Map Section */}
      <div className="w-full h-64 md:h-80">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.123456789!2d73.5532!3d18.7617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDQ1JzQyLjEiTiA3M8KwMzMnMTEuNSJF!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="RS Motor's Vespa Showroom Location - Kamshet, Maharashtra"
          className="grayscale hover:grayscale-0 transition-all duration-500"
        />
      </div>

      {/* Footer content */}
      <div className="section-padding py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">RS</span>
                </div>
                <span className="font-semibold text-lg">RS Motor's</span>
              </div>
              <p className="text-background/70 text-sm mb-6">
                Your authorized Vespa showroom in Kamshet, Maharashtra. 
                Experience Italian excellence with trusted local service.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors" aria-label="Facebook">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors" aria-label="YouTube">
                  <Youtube size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      className="text-background/70 hover:text-primary transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Models */}
            <div>
              <h3 className="font-semibold mb-4">Vespa Models</h3>
              <ul className="space-y-3">
                {vespaModels.map((model) => (
                  <li key={model}>
                    <a 
                      href="#booking" 
                      className="text-background/70 hover:text-primary transition-colors text-sm"
                    >
                      {model}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="text-primary flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-background/70 text-sm">
                    Rajguru Complex, Near AXIS Bank ATM,<br />
                    Kamshet, Maharashtra 410405
                  </span>
                </li>
                <li>
                  <a href="tel:+917028553371" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors">
                    <Phone className="text-primary flex-shrink-0" size={18} />
                    <span className="text-sm">+91 7028553371</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:rsmotors.gogreen@gmail.com" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors">
                    <Mail className="text-primary flex-shrink-0" size={18} />
                    <span className="text-sm">rsmotors.gogreen@gmail.com</span>
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="text-primary flex-shrink-0 mt-0.5" size={18} />
                  <div className="text-sm text-background/70">
                    <p>Mon-Sat: 9:30 AM - 7:00 PM</p>
                    <p>Sunday: 10:00 AM - 4:00 PM</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-background/10 py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm text-center md:text-left">
            © {new Date().getFullYear()} RS Motor's. All rights reserved.
          </p>
          <p className="text-background/50 text-sm">
            Authorized Piaggio Vespa Dealer
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
