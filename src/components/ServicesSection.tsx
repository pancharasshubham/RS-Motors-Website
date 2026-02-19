import { Bike, Calendar, Wrench, Package, FileText } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Bike,
      title: "Vespa Sales",
      description: "Explore the complete range of Vespa scooters including VXL, Vespa Tech, Vespa Qala,Vespa S and Elegante models. Experience Italian craftsmanship with modern technology.",
      features: ["Latest models", "Multiple colors", "Easy EMI options"]
    },
    {
      icon: Calendar,
      title: "Test Ride Booking",
      description: "Schedule a hassle-free test ride at RS Motor's Kamshet showroom. Experience the smooth ride and iconic Vespa feel before you buy.",
      features: ["Flexible timing", "No obligation", "Expert guidance"]
    },
    {
      icon: Wrench,
      title: "Annual Maintenance",
      description: "Keep your Vespa running smoothly with our comprehensive annual maintenance packages. Factory-trained technicians ensure quality service.",
      features: ["Genuine parts", "Trained technicians", "Service warranty"]
    },
    {
      icon: Package,
      title: "Spare Parts",
      description: "Get 100% genuine Vespa spare parts and accessories at RS Motor's. We stock all essential components for quick replacements.",
      features: ["OEM quality", "Competitive pricing", "Quick availability"]
    },
    {
      icon: FileText,
      title: "Insurance & Finance",
      description: "Simplify your Vespa purchase with easy financing options and comprehensive insurance packages. Hassle-free documentation and quick approvals.",
      features: ["Low EMI options", "Quick processing", "Multiple insurers"]
    }
  ];

  return (
    <section id="services" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="heading-section text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-body text-muted-foreground">
            From sales to service, we're your complete Vespa destination in Maharashtra
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <article 
              key={index} 
              className="card-service group"
            >
              <div className="w-14 h-14 mb-5 rounded-2xl bg-vespa-mint flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <service.icon className="text-primary group-hover:text-primary-foreground transition-colors duration-300" size={28} />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
