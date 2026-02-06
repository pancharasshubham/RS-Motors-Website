import { useState, useEffect } from "react";
import { Phone, MessageCircle, Calendar, User, Mail, ChevronDown, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useRateLimit } from "@/hooks/useRateLimit";
import { validateBookingForm, sanitizeInput } from "@/lib/validation";
import { Alert, AlertDescription } from "@/components/ui/alert";

// Replace with your Formspree form ID
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mgolevwe";

const vespaModels = [
  "Vespa VXL 125",
  "Vespa VXL 150",
  "Vespa SXL 125",
  "Vespa SXL 150",
  "Vespa ZX 125",
  "Vespa Elegante 150",
];

const BookingSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    model: "",
    date: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formspreeConfigured, setFormspreeConfigured] = useState(true);

  // Rate limiting: 3 submissions per minute
  const { isLimited, remainingAttempts, resetTime, attempt, refresh } = useRateLimit({
    maxAttempts: 3,
    windowMs: 60000,
  });

  // Check if Formspree is configured
  useEffect(() => {
    if (FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
      setFormspreeConfigured(false);
      console.warn("Formspree not configured. Replace YOUR_FORM_ID with your actual form ID.");
    }
  }, []);

  // Refresh rate limit state periodically
  useEffect(() => {
    if (isLimited) {
      const interval = setInterval(refresh, 1000);
      return () => clearInterval(interval);
    }
  }, [isLimited, refresh]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const sanitizedValue = sanitizeInput(value);
    setFormData((prev) => ({ ...prev, [name]: sanitizedValue }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check rate limit
    if (!attempt()) {
      toast({
        title: "Too many attempts",
        description: "Please wait a moment before submitting again.",
        variant: "destructive",
      });
      return;
    }

    // Validate form
    const validation = validateBookingForm(formData);
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      toast({
        title: "Please fix the errors",
        description: "Some fields need your attention.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      // If Formspree is not configured, show demo mode
      if (!formspreeConfigured) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        toast({
          title: "Demo Mode",
          description: "Formspree not configured. In production, this would submit your booking.",
        });
        resetForm();
        return;
      }

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email || "Not provided",
          model: formData.model,
          preferredDate: formData.date,
          _subject: `New Test Ride Booking - ${formData.model}`,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      toast({
        title: "Booking Request Received! 🎉",
        description: "We'll call you shortly to confirm your test ride.",
      });

      resetForm();
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        title: "Submission failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      model: "",
      date: "",
    });
    setErrors({});
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi! I'm interested in booking a Vespa test ride at RS Motor's Kamshet.");
    window.open(`https://wa.me/917028553371?text=${message}`, "_blank");
  };

  const getRemainingTime = () => {
    if (!resetTime) return "";
    const remaining = Math.max(0, Math.ceil((resetTime - Date.now()) / 1000));
    return `${remaining}s`;
  };

  return (
    <section id="booking" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Form */}
          <div className="card-premium order-2 lg:order-1">
            <h2 className="heading-section text-foreground mb-2">Book a Test Ride</h2>
            <p className="text-muted-foreground mb-8">
              Experience the Vespa difference. Fill in your details and we'll arrange your test ride.
            </p>

            {!formspreeConfigured && (
              <Alert className="mb-6 border-[hsl(var(--warning)/0.5)] bg-[hsl(var(--warning)/0.1)]">
                <AlertCircle className="h-4 w-4 text-[hsl(var(--warning))]" />
                <AlertDescription className="text-[hsl(var(--warning-foreground))]">
                  Demo mode: Replace YOUR_FORM_ID in the code with your Formspree form ID.
                </AlertDescription>
              </Alert>
            )}

            {isLimited && (
              <Alert className="mb-6 border-destructive/50 bg-destructive/10">
                <AlertCircle className="h-4 w-4 text-destructive" />
                <AlertDescription className="text-destructive">
                  Rate limit reached. Please wait {getRemainingTime()} before submitting again.
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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
                    maxLength={100}
                    className={`form-input pl-11 ${errors.name ? "border-destructive focus:ring-destructive/20" : ""}`}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                </div>
                {errors.name && (
                  <p id="name-error" className="mt-1 text-sm text-destructive">
                    {errors.name}
                  </p>
                )}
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
                    maxLength={15}
                    className={`form-input pl-11 ${errors.phone ? "border-destructive focus:ring-destructive/20" : ""}`}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                </div>
                {errors.phone && (
                  <p id="phone-error" className="mt-1 text-sm text-destructive">
                    {errors.phone}
                  </p>
                )}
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
                    maxLength={255}
                    className={`form-input pl-11 ${errors.email ? "border-destructive focus:ring-destructive/20" : ""}`}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                </div>
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-destructive">
                    {errors.email}
                  </p>
                )}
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
                    className={`form-input appearance-none pr-10 ${errors.model ? "border-destructive focus:ring-destructive/20" : ""}`}
                    aria-invalid={!!errors.model}
                    aria-describedby={errors.model ? "model-error" : undefined}
                  >
                    <option value="">Select a Vespa model</option>
                    {vespaModels.map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                    size={18}
                  />
                </div>
                {errors.model && (
                  <p id="model-error" className="mt-1 text-sm text-destructive">
                    {errors.model}
                  </p>
                )}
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
                    min={new Date().toISOString().split("T")[0]}
                    className={`form-input pl-11 ${errors.date ? "border-destructive focus:ring-destructive/20" : ""}`}
                    aria-invalid={!!errors.date}
                    aria-describedby={errors.date ? "date-error" : undefined}
                  />
                </div>
                {errors.date && (
                  <p id="date-error" className="mt-1 text-sm text-destructive">
                    {errors.date}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isLimited}
                className="btn-cta w-full disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Submitting...
                  </>
                ) : isLimited ? (
                  `Wait ${getRemainingTime()}`
                ) : (
                  "Confirm Booking"
                )}
              </button>

              {remainingAttempts < 3 && !isLimited && (
                <p className="text-center text-sm text-muted-foreground">
                  {remainingAttempts} submission{remainingAttempts !== 1 ? "s" : ""} remaining
                </p>
              )}
            </form>
          </div>

          {/* Contact options */}
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="heading-section text-foreground">Get in Touch</h2>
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
                className="w-full flex items-center gap-4 p-5 rounded-2xl bg-[hsl(var(--whatsapp)/0.1)] hover:bg-[hsl(var(--whatsapp)/0.2)] transition-colors"
              >
                <div className="w-14 h-14 rounded-2xl bg-[hsl(var(--whatsapp))] flex items-center justify-center">
                  <MessageCircle className="text-primary-foreground" size={24} />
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
