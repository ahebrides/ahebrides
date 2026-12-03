import { EnquiryLink } from "@/components/EnquiryCta";
import { SERVICES } from "@/data/siteNavigation";


const ServicesSection = () => {
  return (
    <section id="services" className="bg-secondary px-6 md:px-16 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-16 md:mb-24">
          SERVICES.
        </h2>
        <div className="grid md:grid-cols-2 gap-px bg-border">
          {SERVICES.map((service) => (
            <div key={service.id} id={service.id} className="bg-secondary p-8 md:p-12">
              <h3 className="text-foreground text-xl md:text-2xl font-bold tracking-tight mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground font-light leading-relaxed mb-6">
                {service.description}
              </p>
              <EnquiryLink interest={service.interest}>Learn More →</EnquiryLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
