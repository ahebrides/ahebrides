import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/useFadeIn";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import SiteNav from "@/components/SiteNav";
import FooterSection from "@/components/FooterSection";
import { PrimaryCta, SecondaryCta } from "@/components/EnquiryCta";
import { MediaFrame } from "@/components/portfolio/ProjectParts";
import { JustifiedRow } from "@/components/portfolio/FeatureLayout";
import ProcessBreakdown from "@/components/ProcessBreakdown";
import { SERVICES, type Service } from "@/data/services";
import { enquiryHref } from "@/data/portfolio";

/**
 * /services: four disciplines, each shown through real work, real
 * interfaces or real process artefacts, with deliverables, value, relevant
 * work and a service-specific enquiry.
 */

const isPortrait = (ratio: string) => {
  const [w, h] = ratio.split("/").map(Number);
  return w / h < 1;
};

const ServiceSection = ({ service, alt }: { service: Service; alt: boolean }) => (
  <section
    id={service.id}
    aria-labelledby={`${service.id}-title`}
    className={`scroll-mt-4 border-b border-border/60 ${alt ? "bg-secondary" : "bg-background"}`}
  >
    <div className="px-6 md:px-16 pt-24 md:pt-32 pb-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16 items-end">
        <div className="md:col-span-7">
          <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-5">Service {service.number}</p>
          <h2 id={`${service.id}-title`} className="heading-display text-foreground text-4xl md:text-7xl leading-[0.95]">
            {service.title}.
          </h2>
        </div>
        <p className="md:col-span-5 text-foreground text-xl md:text-2xl font-light tracking-tight leading-snug">
          {service.proposition}
        </p>
      </div>
    </div>

    <div className="px-6 md:px-16">
      {service.breakdown ? (
        <ProcessBreakdown
          id={`${service.id}-breakdown`}
          title={service.breakdown.title}
          subtitle={service.breakdown.subtitle}
          intro="The five cards published with the ERASED release show the production system behind a finished film: original artwork, a timed script, a fixed cast and fixed locations, coordinated before anything is generated. It is evidence of structured AI production, not of a deployed business automation system."
          steps={service.breakdown.steps}
        />
      ) : (
        <MediaFrame
          image={{ ...service.visual, caption: service.visual.label }}
          sizes={isPortrait(service.visual.ratio) ? "(min-width: 768px) 576px, 100vw" : "(min-width: 1280px) 1152px, 100vw"}
          className={isPortrait(service.visual.ratio) ? "max-w-xl mx-auto" : "max-w-6xl mx-auto"}
        />
      )}
    </div>

    <div className="px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16">
        <div className="md:col-span-5">
          <h3 className="text-accent text-xs tracking-widest uppercase mb-5">What you can commission</h3>
          <ul className="space-y-3">
            {service.deliverables.map((d) => (
              <li key={d} className="flex gap-3 text-foreground/85 font-light leading-relaxed border-b border-border/60 pb-3">
                <span aria-hidden="true" className="text-muted-foreground">·</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-7 space-y-10">
          <div className="border-l-2 border-accent pl-6">
            <h3 className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-3">Why it matters</h3>
            <p className="text-foreground/85 font-light text-lg leading-relaxed">{service.value}</p>
          </div>
          {service.note && <p className="text-xs font-mono text-muted-foreground leading-relaxed">{service.note}</p>}
          <div>
            <h3 className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-3">See the work</h3>
            <ul className="border-t border-border">
              {service.work.map((w) => (
                <li key={w.href + w.label} className="border-b border-border">
                  <Link to={w.href} className="group flex items-baseline justify-between gap-4 py-3 min-h-[44px] hover:text-accent transition-colors">
                    <span className="text-foreground group-hover:text-accent font-medium tracking-tight">{w.label}</span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{w.status} →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <PrimaryCta to={enquiryHref(service.interest)}>{service.cta.toUpperCase()}</PrimaryCta>
        </div>
      </div>

      {service.gallery.length > 0 && (
        <div className="max-w-6xl mx-auto mt-16 md:mt-24">
          <JustifiedRow media={service.gallery.map((g) => ({ ...g, caption: g.label }))} />
        </div>
      )}
    </div>
  </section>
);

const Services = () => {
  const containerRef = useFadeIn();
  useScrollToHash();

  return (
    <div ref={containerRef} className="bg-background text-foreground">
      <SiteNav />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <section aria-labelledby="services-title" className="px-6 md:px-16 pt-12 md:pt-20 pb-16 md:pb-24">
          <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16 items-end">
            <div className="md:col-span-7">
              <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">A.HEBRIDES. / Services</p>
              <h1 id="services-title" className="heading-display text-foreground text-5xl md:text-8xl leading-[0.9] mb-10">
                What I can make for you.
              </h1>
              <p className="text-foreground/80 font-light text-lg md:text-xl leading-relaxed max-w-2xl">
                Four disciplines, one practice. Every example on this page is real work: released films and campaigns,
                live websites, and the production systems behind them.
              </p>
            </div>
            <nav aria-label="Services" className="md:col-span-5">
              <p className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-4">Disciplines</p>
              <ol className="border-t border-border">
                {SERVICES.map((s) => (
                  <li key={s.id} className="border-b border-border">
                    <Link to={{ hash: s.id }} className="group flex items-center gap-4 py-3 min-h-[44px] hover:bg-secondary/60 transition-colors">
                      <span className="text-xs font-mono text-muted-foreground w-6">{s.number}</span>
                      <span className="flex-1 text-foreground font-medium tracking-tight">{s.title}</span>
                      <span aria-hidden="true" className="text-accent group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </section>

        {SERVICES.map((service, i) => (
          <ServiceSection key={service.id} service={service} alt={i % 2 === 1} />
        ))}

        <section aria-labelledby="services-cta" data-index-avoid className="px-6 md:px-16 py-24 md:py-32 text-center">
          <h2 id="services-cta" className="heading-display text-foreground text-4xl md:text-7xl mb-8 max-w-5xl mx-auto">
            Not sure which one you need?
          </h2>
          <p className="text-foreground/70 font-light text-lg leading-relaxed max-w-2xl mx-auto mb-12">
            Most projects use more than one. Tell me what you're trying to do and I'll tell you honestly what would help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PrimaryCta to={enquiryHref("general")}>START A PROJECT.</PrimaryCta>
            <SecondaryCta to="/portfolio">VIEW THE PORTFOLIO</SecondaryCta>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
};

export default Services;
