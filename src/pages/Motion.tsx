import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/useFadeIn";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import SiteNav from "@/components/SiteNav";
import FooterSection from "@/components/FooterSection";
import { PrimaryCta, SecondaryCta } from "@/components/EnquiryCta";
import { FilmPoster } from "@/components/portfolio/ProjectParts";
import { MOTION_CATEGORY_LABEL, MOTION_FILMS, MOTION_SERIES, formatFilmDate, type MotionCategory, type PortfolioFilm } from "@/data/motion";
import { MediaFrame } from "@/components/portfolio/ProjectParts";
import { PUBLISHED_PROJECTS, enquiryHref } from "@/data/portfolio";

/**
 * MOTION.: the studio's screening archive (in construction).
 * Every card links to a verified, published film. No embeds, no autoplay:
 * nothing third-party loads until a visitor chooses to watch.
 */

const FEATURED_ID = "ailleurs-short-film";

const SHELVES: { id: string; title: string; categories: MotionCategory[] }[] = [
  { id: "films", title: "Short films and campaigns", categories: ["fashion-film", "short-film", "commercial", "original"] },
  { id: "lookbooks", title: "Lookbooks and motion", categories: ["lookbook", "reel", "experiment"] },
];

type Filter = MotionCategory | "all";

const projectOf = (film: PortfolioFilm) => PUBLISHED_PROJECTS.find((p) => p.slug === film.project);

const Motion = () => {
  const containerRef = useFadeIn();
  useScrollToHash();
  const [filter, setFilter] = useState<Filter>("all");

  const featured = MOTION_FILMS.find((f) => f.id === FEATURED_ID);
  const rest = MOTION_FILMS.filter((f) => f.id !== FEATURED_ID && !f.series && f.poster).sort((a, b) =>
    (b.uploadDate ?? "").localeCompare(a.uploadDate ?? "")
  );
  const categories = useMemo(
    () => (Object.keys(MOTION_CATEGORY_LABEL) as MotionCategory[]).filter((c) => MOTION_FILMS.some((f) => f.category === c)),
    []
  );
  const shows = (film: PortfolioFilm) => filter === "all" || film.category === filter;
  const visibleCount = MOTION_FILMS.filter(shows).length;

  return (
    <div ref={containerRef} className="bg-background text-foreground">
      <SiteNav />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <section aria-labelledby="motion-title" className="px-6 md:px-16 pt-12 md:pt-20 pb-12 md:pb-16">
          <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16 items-end">
            <div className="md:col-span-8">
              <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">A.HEBRIDES. / Screening Archive</p>
              <h1 id="motion-title" className="heading-display text-foreground text-6xl md:text-8xl lg:text-9xl leading-[0.9] mb-8">
                Motion.
              </h1>
              <p className="text-foreground text-2xl md:text-4xl font-light tracking-tight leading-snug max-w-3xl">
                Stories in motion. Ideas brought to life.
              </p>
            </div>
            <aside aria-label="Archive status" className="md:col-span-4 border border-border p-6">
              <p className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border border-accent/40 text-accent mb-4">
                In construction
              </p>
              <p className="text-foreground/70 text-sm font-light leading-relaxed">
                The motion archive is currently being expanded. Additional films and production material will be added.
              </p>
            </aside>
          </div>
        </section>

        <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-sm border-y border-border px-6 md:px-16">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
            <div role="group" aria-label="Filter films by category" className="flex gap-6 overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0 py-4 [scrollbar-width:none]">
              {(["all", ...categories] as Filter[]).map((c) => {
                const active = c === filter;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(c)}
                    className={`shrink-0 text-xs tracking-[0.25em] uppercase pb-1 border-b transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                      active ? "text-foreground border-accent" : "text-muted-foreground border-transparent hover:text-foreground"
                    }`}
                  >
                    {c === "all" ? "All Films" : MOTION_CATEGORY_LABEL[c]}
                  </button>
                );
              })}
            </div>
            <p aria-live="polite" className="hidden md:block shrink-0 text-xs font-mono text-muted-foreground">
              {visibleCount} {visibleCount === 1 ? "film" : "films"}
            </p>
          </div>
        </div>

        {featured && (
          <section id={featured.id} aria-labelledby="featured-film" hidden={!shows(featured)} className="scroll-mt-14 px-6 md:px-16 py-16 md:py-24 border-b border-border/60">
            <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16 items-center">
              <div className="md:col-span-5 flex justify-center md:justify-start">
                <FilmPoster film={featured} className="w-full max-w-[360px]" />
              </div>
              <div className="md:col-span-7">
                <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">
                  Featured film · {MOTION_CATEGORY_LABEL[featured.category]}
                </p>
                <h2 id="featured-film" className="heading-display text-foreground text-4xl md:text-6xl leading-[0.95] mb-6">
                  {featured.title}
                </h2>
                <p className="text-foreground/80 font-light text-lg leading-relaxed mb-8 max-w-xl">{featured.description}</p>
                <FilmMeta film={featured} />
              </div>
            </div>
          </section>
        )}

        {SHELVES.map((shelf) => {
          const films = rest.filter((f) => shelf.categories.includes(f.category));
          if (films.length === 0) return null;
          return (
            <section
              key={shelf.id}
              id={shelf.id}
              aria-labelledby={`${shelf.id}-title`}
              hidden={!films.some(shows)}
              className="scroll-mt-14 px-6 md:px-16 py-16 md:py-24 border-b border-border/60 fade-in-section"
            >
              <div className="max-w-6xl mx-auto">
                <h2 id={`${shelf.id}-title`} className="heading-display text-foreground text-2xl md:text-4xl mb-10 md:mb-14">
                  {shelf.title}.
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                  {films.map((film) => (
                    <li key={film.id} id={film.id} hidden={!shows(film)} className="scroll-mt-14">
                      <FilmPoster film={film} className="w-full max-w-[340px]" />
                      <div className="mt-4 max-w-[340px]">
                        <FilmMeta film={film} compact />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}

        {/* Campaign series: grouped releases, each reel a verified link. */}
        {MOTION_SERIES.map((series) => {
          const films = MOTION_FILMS.filter((f) => f.series === series.id).sort((a, b) =>
            (a.uploadDate ?? "").localeCompare(b.uploadDate ?? "")
          );
          const project = PUBLISHED_PROJECTS.find((p) => p.slug === series.project);
          return (
            <section
              key={series.id}
              id={series.id}
              aria-labelledby={`${series.id}-title`}
              hidden={!films.some(shows)}
              className="scroll-mt-14 px-6 md:px-16 py-16 md:py-24 border-b border-border/60 bg-secondary"
            >
              <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16">
                <div className="md:col-span-5">
                  <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">Campaign series · {films.length} reels</p>
                  <h2 id={`${series.id}-title`} className="heading-display text-foreground text-3xl md:text-5xl leading-[0.95] mb-6">
                    {series.title}
                  </h2>
                  <p className="text-foreground/75 font-light leading-relaxed mb-8">{series.description}</p>
                  <MediaFrame image={series.keyVisual} sizes="(min-width: 768px) 40vw, 100vw" />
                  {project && (
                    <Link to={`/portfolio#${project.slug}`} className="inline-block mt-6 text-accent text-xs tracking-widest uppercase hover:text-accent/80 transition-colors">
                      Project: {project.title} →
                    </Link>
                  )}
                </div>
                <ol className="md:col-span-7 border-t border-border self-start">
                  {films.map((film, i) => (
                    <li key={film.id} id={film.id} hidden={!shows(film)} className="scroll-mt-14 border-b border-border">
                      <a
                        href={film.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-4 min-h-[56px] focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
                      >
                        <span className="text-xs font-mono text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                        <span className="text-foreground font-medium tracking-tight group-hover:text-accent transition-colors">
                          {film.title}
                          <span className="sr-only"> (watch on {film.platform}, opens in a new tab)</span>
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground whitespace-nowrap">
                          Watch <span aria-hidden="true">↗</span>
                        </span>
                        <span />
                        <span className="col-span-2 text-sm font-light text-foreground/60 leading-relaxed">
                          {film.description}
                          <span className="block text-[10px] font-mono uppercase tracking-wider text-muted-foreground mt-1">
                            {[formatFilmDate(film.uploadDate), MOTION_CATEGORY_LABEL[film.category], film.platform].filter(Boolean).join(" · ")}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          );
        })}

        <section aria-labelledby="motion-cta" data-index-avoid className="px-6 md:px-16 py-24 md:py-32 text-center">
          <h2 id="motion-cta" className="heading-display text-foreground text-4xl md:text-6xl mb-8 max-w-4xl mx-auto">
            Have a story that should move?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PrimaryCta to={enquiryHref("film")}>COMMISSION A FILM.</PrimaryCta>
            <SecondaryCta to="/portfolio">VIEW THE PORTFOLIO</SecondaryCta>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
};

const FilmMeta = ({ film, compact = false }: { film: PortfolioFilm; compact?: boolean }) => {
  const project = projectOf(film);
  const date = formatFilmDate(film.uploadDate);
  return (
    <dl className={`text-sm space-y-1 ${compact ? "text-xs" : ""}`}>
      <div className="flex flex-wrap gap-x-3">
        <dt className="text-muted-foreground font-light">Category</dt>
        <dd className="text-foreground">{MOTION_CATEGORY_LABEL[film.category]}</dd>
      </div>
      {date && (
        <div className="flex flex-wrap gap-x-3">
          <dt className="text-muted-foreground font-light">Published</dt>
          <dd className="text-foreground">{date}</dd>
        </div>
      )}
      {film.credits?.map((c) => (
        <div key={c.role} className="flex flex-wrap gap-x-3">
          <dt className="text-muted-foreground font-light">{c.role}</dt>
          <dd className="text-foreground">{c.name}</dd>
        </div>
      ))}
      {project && (
        <div className="pt-2">
          <Link to={`/portfolio#${project.slug}`} className="text-accent text-xs tracking-widest uppercase hover:text-accent/80 transition-colors">
            Project: <span className={/[a-z]/.test(project.title) ? "normal-case" : undefined}>{project.title}</span> →
          </Link>
        </div>
      )}
    </dl>
  );
};

export default Motion;
