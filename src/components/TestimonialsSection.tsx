import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Rahul Sharma",
      location: "Lonavala",
      rating: 5,
      text: "Excellent experience at RS Motor's! The team was very helpful in explaining all Vespa models. Got my Vespa SXL 150 with great finance options. Highly recommended!",
      model: "Vespa SXL 150"
    },
    {
      name: "Priya Deshmukh",
      location: "Kamshet",
      rating: 5,
      text: "Best Vespa showroom near Pune! Professional service and genuine spare parts. My Vespa runs like new after their maintenance service. Very satisfied!",
      model: "Vespa VXL 125"
    },
    {
      name: "Amit Patil",
      location: "Malavli",
      rating: 5,
      text: "Smooth test ride experience and transparent pricing. The staff at RS Motor's made my first scooter purchase memorable. Thank you for the wonderful service!",
      model: "Vespa ZX 125"
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-vespa-cream">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="heading-section text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-body text-muted-foreground">
            Join hundreds of happy Vespa owners in Kamshet and beyond
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-card rounded-2xl p-6 md:p-8 shadow-card relative"
            >
              <Quote className="absolute top-6 right-6 text-vespa-mint" size={32} />
              
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="fill-vespa-gold text-vespa-gold" size={18} />
                ))}
              </div>

              {/* Quote */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-semibold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location} • {testimonial.model}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
