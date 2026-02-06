import { useState } from "react";
import { Phone, MessageCircle, Calendar, User, Mail, ChevronDown } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const BookingSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    model: "",
    date: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const vespaModels = [
    "Vespa VXL 125",
    "Vespa VXL 150",
    "Vespa SXL 125",
    "Vespa SXL 150",
    "Vespa ZX 125",
    "Vespa Elegante 150"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Booking Request Received! 🎉",
      description: "We'll call you shortly to confirm your test ride.",
    });

    setFormData({
      name: "",
      phone: "",
      email: "",
      model: "",
      date: ""
    });
    setIsSubmitting(false);
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi! I'm interested in booking a Vespa test ride at RS Motor's Kamshet.");
    window.open(`https://wa.me/917028553371?text=${message}`, '_blank');
  };

  return (
    <section id="booking" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Form */}
          <div className="card-premium order-2 lg:order-1">
            <h2 className="heading-section text-foreground mb-2">
              Book a Test Ride
            </h2>
            <p className="text-muted-foreground mb-8">
              Experience the Vespa difference. Fill in your details and we'll arrange your test ride.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="form-label">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="form-input pl-11"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="form-label">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="form-input pl-11"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="form-input pl-11"
                  />
                </div>
              </div>

              {/* Model Selection */}
              <div>
                <label htmlFor="model" className="form-label">
                  Preferred Model *
                </label>
                <div className="relative">
                  <select
                    id="model"
                    name="model"
                    required
                    value={formData.model}
                    onChange={handleInputChange}
                    className="form-input appearance-none pr-10"
                  >
                    <option value="">Select a Vespa model</option>
                    {vespaModels.map((model) => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={18} />
                </div>
              </div>

              {/* Date */}
              <div>
                <label htmlFor="date" className="form-label">
                  Preferred Date *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="form-input pl-11"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-cta w-full disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Confirm Booking"}
              </button>
            </form>
          </div>

          {/* Contact options */}
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="heading-section text-foreground">
              Get in Touch
            </h2>
            <p className="text-body text-muted-foreground">
              Prefer to talk? Reach out to us directly via phone or WhatsApp for instant assistance.
            </p>

            {/* Quick contact cards */}
            <div className="space-y-4">
              {/* Call button */}
              <a 
                href="tel:+917028553371" 
                className="flex items-center gap-4 p-5 rounded-2xl bg-secondary hover:bg-primary/10 transition-colors group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center">
                  <Phone className="text-primary-foreground" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Call Now</p>
                  <p className="text-muted-foreground">+91 7028553371</p>
                </div>
              </a>

              {/* WhatsApp button */}
              <button 
                onClick={openWhatsApp}
                className="w-full flex items-center gap-4 p-5 rounded-2xl bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#25D366] flex items-center justify-center">
                  <MessageCircle className="text-white" size={24} />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground">WhatsApp</p>
                  <p className="text-muted-foreground">Quick response guaranteed</p>
                </div>
              </button>
            </div>

            {/* Business hours */}
            <div className="p-6 rounded-2xl bg-vespa-mint">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Calendar size={20} className="text-primary" />
                Business Hours
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Saturday</span>
                  <span className="text-foreground font-medium">9:30 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="text-foreground font-medium">10:00 AM - 4:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
