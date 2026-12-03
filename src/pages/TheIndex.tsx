import { useFadeIn } from "@/hooks/useFadeIn";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import SiteNav from "@/components/SiteNav";
import FooterSection from "@/components/FooterSection";
import { PrimaryCta } from "@/components/EnquiryCta";
import { PUBLISHED_PROJECTS } from "@/data/portfolio";

/**
 * THE INDEX.: holding page for a future creative experience (coming soon).
 * Deliberately light: typography and a CSS-only index of hairlines, one per
 * published project, hinting at a different way to move through the work.
 */
const TheIndex = () => {
  const containerRef = useFadeIn();
  useScrollToHash();

  return (
    <div ref={containerRef} className="bg-background text-foreground">
      <SiteNav />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <section aria-labelledby="the-index-title" className="relative overflow-hidden px-6 md:px-16 pt-16 md:pt-28 pb-24 md:pb-36 min-h-[78vh] flex items-end">
          {/* Abstract index: a hairline and a number for every project, nothing more. */}
          <ol aria-hidden="true" className="absolute inset-x-6 md:inset-x-16 top-10 md:top-16 flex justify-between pointer-events-none select-none">
            {PUBLISHED_PROJECTS.map((p, i) => (
              <li key={p.slug} className="flex flex-col items-center gap-3" style={{ opacity: 0.25 + (i % 3) * 0.12 }}>
                <span className="text-[10px] font-mono text-muted-foreground">{p.number}</span>
                <span className={`block w-px bg-foreground/40 ${["h-24", "h-40", "h-32", "h-52", "h-28", "h-44", "h-36"][i % 7]}`} />
              </li>
            ))}
          </ol>

          <div className="relative max-w-6xl w-full mx-auto">
            <p className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border border-accent/40 text-accent mb-8">
              Coming soon
            </p>
            <h1 id="the-index-title" className="heading-display text-foreground text-6xl md:text-8xl lg:text-9xl leading-[0.9] mb-8">
              The Index.
            </h1>
            <p className="text-foreground text-2xl md:text-4xl font-light tracking-tight leading-snug max-w-3xl mb-6">
              A different way to explore the work.
            </p>
            <p className="text-foreground/60 text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-3">
              Films. Art. Ideas. Experiments. Connections.
            </p>
            <p className="text-foreground/60 text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-12">
              An evolving creative archive from A.HEBRIDES.
            </p>
            <p className="heading-display text-accent text-xl md:text-2xl mb-12">Coming soon.</p>
            <PrimaryCta to="/portfolio">EXPLORE THE PORTFOLIO</PrimaryCta>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
};

export default TheIndex;
