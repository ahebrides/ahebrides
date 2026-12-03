import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useFadeIn } from "@/hooks/useFadeIn";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import SiteNav from "@/components/SiteNav";
import FooterSection from "@/components/FooterSection";
import { PrimaryCta, SecondaryCta } from "@/components/EnquiryCta";
import ProjectSection from "@/components/portfolio/ProjectSection";
import { StatusBadge } from "@/components/portfolio/ProjectParts";
import UpcomingTeaser from "@/components/portfolio/UpcomingTeaser";
import {
  PORTFOLIO_CATEGORIES,
  PUBLISHED_PROJECTS,
  UPCOMING_PROJECTS,
  enquiryHref,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/portfolio";

type Filter = PortfolioCategory | "all";

const matches = (project: PortfolioProject, filter: Filter) =>
  filter === "all" || project.categories.includes(filter);

const Portfolio = () => {
  const containerRef = useFadeIn();
  useScrollToHash();
  // Server render always uses "all", so every project is in the prerendered HTML.
  const [filter, setFilter] = useState<Filter>("all");

  const { hash, key } = useLocation();
  const visibleCount = PUBLISHED_PROJECTS.filter((p) => matches(p, filter)).length;
  const activeLabel = PORTFOLIO_CATEGORIES.find((c) => c.id === filter)?.label;

  /** The project a hash points at: the project itself or one of its chapters. */
  const projectFor = useCallback(
    (id: string) => PUBLISHED_PROJECTS.find((p) => id === p.slug || id.startsWith(`${p.slug}-`)),
    []
  );

  // A deep link or index choice must never land on a project hidden by the filter.
  // The filter is read through a ref so that choosing a filter later does not
  // re-trigger this for the hash already in the URL.
  const filterRef = useRef(filter);
  filterRef.current = filter;
  const reveal = useCallback(
    (id: string) => {
      const project = projectFor(id);
      if (project && !matches(project, filterRef.current)) setFilter("all");
    },
    [projectFor]
  );
  useEffect(() => {
    if (hash) reveal(decodeURIComponent(hash.slice(1)));
  }, [hash, key, reveal]);


  return (
    <div ref={containerRef} className="bg-background text-foreground">
      <SiteNav />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        {/* INTRODUCTION */}
        <section aria-labelledby="portfolio-title" className="px-6 md:px-16 pt-12 md:pt-20 pb-16 md:pb-24">
          <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16 items-end">
            <div className="md:col-span-7">
              <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">A.HEBRIDES. / Selected Works</p>
              <h1 id="portfolio-title" className="heading-display text-foreground text-5xl md:text-8xl lg:text-9xl leading-[0.9] mb-10">
                Ideas made visible.
              </h1>
              <div className="space-y-6 text-foreground/80 font-light text-lg md:text-xl leading-relaxed max-w-2xl">
                <p>
                  A selection of films, campaigns, editorial imagery and visual experiments developed at the intersection
                  of art, commerce and emerging technology.
                </p>
                <p className="text-foreground/60">
                  From independent fashion campaigns to original cinematic worlds, each project begins with an idea and
                  explores how far that idea can be taken. Original productions are labelled with their current status.
                </p>
              </div>
            </div>

            {/* Project index: a table of contents that doubles as the invitation to explore. */}
            <nav aria-label="Project index" className="md:col-span-5">
              <p className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-4">Index</p>
              <ol className="border-t border-border">
                {PUBLISHED_PROJECTS.map((p) => (
                  <li key={p.slug} className="border-b border-border">
                    <Link to={{ hash: p.slug }} onClick={() => reveal(p.slug)} className="group flex items-center gap-4 py-3 hover:bg-secondary/60 transition-colors">
                      <span className="text-xs font-mono text-muted-foreground w-6">{p.number}</span>
                      <span className="flex-1 text-foreground font-medium tracking-tight">{p.title}</span>
                      {p.status !== "released" && <StatusBadge project={p} />}
                      <span aria-hidden="true" className="text-accent group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </li>
                ))}
              </ol>
              {UPCOMING_PROJECTS.map((u) => (
                <Link
                  key={u.slug}
                  to={{ hash: u.slug }}
                  onClick={() => setFilter("all")}
                  className="group flex items-center gap-4 py-3 border-b border-border border-dashed hover:bg-secondary/60 transition-colors"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-accent w-6">Next</span>
                  <span className="flex-1 text-foreground/70 font-medium tracking-tight">
                    {u.title} {u.subtitle}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Coming soon</span>
                </Link>
              ))}
            </nav>
          </div>
        </section>

        {/* CATEGORY FILTER */}
        <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-sm border-y border-border px-6 md:px-16">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
            <div role="group" aria-label="Filter projects by category" className="min-w-0 flex-1 flex gap-5 lg:gap-6 overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0 py-4 [scrollbar-width:none]">
              {PORTFOLIO_CATEGORIES.map((c) => {
                const active = c.id === filter;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(c.id)}
                    className={`shrink-0 text-xs tracking-[0.2em] uppercase pb-1 border-b transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                      active ? "text-foreground border-accent" : "text-muted-foreground border-transparent hover:text-foreground"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
            <p aria-live="polite" className="hidden md:block shrink-0 text-xs font-mono text-muted-foreground">
              {visibleCount} {visibleCount === 1 ? "project" : "projects"}
              {filter !== "all" && <span className="sr-only"> in {activeLabel}</span>}
            </p>
          </div>
        </div>

        {/* PROJECTS: one editorial sequence, in the order set by src/data/portfolio.ts */}
        {PUBLISHED_PROJECTS.map((project, i) => (
          <section
            key={project.slug}
            id={project.slug}
            aria-label={project.title}
            hidden={!matches(project, filter)}
            className={`scroll-mt-14 border-b border-border/60 ${i % 2 === 1 ? "bg-secondary" : "bg-background"}`}
          >
            <ProjectSection project={project} />
          </section>
        ))}

        {/* UPCOMING: teasers, not counted with the published projects */}
        {UPCOMING_PROJECTS.map((u) => (
          <section
            key={u.slug}
            id={u.slug}
            aria-labelledby={`${u.slug}-title`}
            hidden={filter !== "all" && !u.categories.includes(filter)}
            className="scroll-mt-14 border-b border-border/60 bg-background"
          >
            <UpcomingTeaser project={u} />
          </section>
        ))}

        {/* COMMERCIAL INVITATION */}
        <section aria-labelledby="start-project" data-index-avoid className="px-6 md:px-16 py-24 md:py-32 text-center fade-in-section">
          <h2 id="start-project" className="heading-display text-foreground text-4xl md:text-7xl mb-8 max-w-5xl mx-auto">
            Your business. Your story. A different way to tell it.
          </h2>
          <p className="text-foreground/70 font-light text-lg leading-relaxed max-w-2xl mx-auto mb-12">
            Whether you need a cinematic product campaign, a distinctive visual identity, a better digital experience or
            a practical AI solution, A.HEBRIDES. brings creative direction and emerging technology together to help make
            it happen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <PrimaryCta to={enquiryHref("general")}>START A PROJECT.</PrimaryCta>
            <SecondaryCta to="/about">ABOUT LAURENT</SecondaryCta>
          </div>
          <a href="mailto:laurent@ahebrides.co.uk" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
            laurent@ahebrides.co.uk
          </a>
        </section>
      </main>

      <FooterSection />
    </div>
  );
};

export default Portfolio;
