import { Link } from "react-router-dom";
import { SERVICES } from "@/data/services";

/**
 * Homepage SERVICES.: the four disciplines as an image-led editorial grid.
 * Each card is one link to its section on /services. Images are real work;
 * hover adds a slow push-in and a cyan rule, never a darkening or filter.
 * Older homepage anchors (#service-…) are kept on the matching card.
 */

const CARD_FOCUS: Record<string, string> = {
  "creative-production": "50% 30%",
  "brand-art-direction": "50% 40%",
  "digital-experiences": "0% 0%",
  "ai-solutions": "50% 62%",
};

const ServicesSection = () => (
  <section id="services" aria-labelledby="services-home-title" className="bg-secondary px-6 md:px-16 py-24 md:py-32">
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
        <h2 id="services-home-title" className="heading-display text-foreground text-3xl md:text-5xl">
          SERVICES.
        </h2>
        <p className="text-foreground/70 font-light text-lg leading-relaxed max-w-md">
          Four disciplines, shown through real work rather than promises.
        </p>
      </div>

      <ul className="grid md:grid-cols-2 gap-x-8 gap-y-14 md:gap-y-20">
        {SERVICES.map((service) => {
          const img = service.visual;
          const srcSet =
            img.srcSmall && img.smallWidth && img.width ? `${img.srcSmall} ${img.smallWidth}w, ${img.src} ${img.width}w` : undefined;
          return (
            <li key={service.id} id={`home-${service.id}`} className="relative">
              {service.legacyAnchors.map((a) => (
                <span key={a} id={a} aria-hidden="true" className="absolute -top-4" />
              ))}
              <Link
                to={`/services#${service.id}`}
                className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <div className="relative overflow-hidden bg-background aspect-[16/10]">
                  <img
                    src={img.src}
                    srcSet={srcSet}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: CARD_FOCUS[service.id] ?? img.focus }}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="block h-px bg-accent origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-500 motion-reduce:transition-none"
                />
                <div className="pt-5 grid grid-cols-[auto_1fr] gap-x-5">
                  <span className="text-xs font-mono text-muted-foreground pt-2">{service.number}</span>
                  <div>
                    <h3 className="heading-display text-foreground text-2xl md:text-3xl leading-tight mb-3">{service.title}</h3>
                    <p className="text-foreground/70 font-light leading-relaxed mb-4">{service.summary}</p>
                    <span className="text-accent text-sm tracking-widest uppercase">
                      Learn more <span className="sr-only">about {service.title}</span> →
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-16 md:mt-20">
        <Link
          to="/services"
          className="inline-block border border-foreground/40 text-foreground px-10 md:px-12 py-5 text-sm tracking-widest font-medium hover:border-foreground transition-colors"
        >
          VIEW ALL SERVICES
        </Link>
      </div>
    </div>
  </section>
);

export default ServicesSection;
