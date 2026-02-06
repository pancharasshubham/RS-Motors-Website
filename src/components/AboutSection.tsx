import { Shield, Wrench, Award, CheckCircle } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Award,
      title: "Official Dealer",
      description: "Authorized Piaggio Vespa dealership with certified sales team"
    },
    {
      icon: Shield,
      title: "Genuine Parts",
      description: "100% authentic Vespa spare parts with manufacturer warranty"
    },
    {
      icon: Wrench,
      title: "Warranty Support",
      description: "Complete warranty coverage and after-sales support"
    }
  ];

  return (
    <section id="about" className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-6">
            <h2 className="heading-section text-foreground">
              Your Trusted Vespa Partner in Kamshet
            </h2>
            
            <p className="text-body text-muted-foreground">
              RS Motor's is your authorized Vespa dealership serving Kamshet, Lonavala, and surrounding areas 
              in Maharashtra. We bring the iconic Italian scooter experience to your doorstep with genuine 
              products, certified technicians, and reliable service.
            </p>

            <ul className="space-y-3">
              {[
                "Authorized Piaggio Vespa dealership",
                "Genuine OEM spare parts availability",
                "Factory-trained certified technicians",
                "Comprehensive after-sales service",
                "Easy financing & insurance assistance"
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-foreground">
                  <CheckCircle className="text-primary flex-shrink-0" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust badges grid */}
          <div className="grid sm:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="card-service text-center p-6"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-vespa-mint flex items-center justify-center">
                  <feature.icon className="text-primary" size={28} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
