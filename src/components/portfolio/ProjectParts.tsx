import { Link } from "react-router-dom";
import { EnquiryLink } from "@/components/EnquiryCta";
import {
  STATUS_LABEL,
  type PortfolioFilm,
  type PortfolioImage,
  type PortfolioProject,
} from "@/data/portfolio";

/** Image at its native aspect ratio, lazy-loaded, with an optional mono caption. */
export const MediaFrame = ({
  image,
  eager = false,
  className = "",
}: {
  image: PortfolioImage;
  eager?: boolean;
  className?: string;
}) => {
  const [w, h] = image.ratio.split("/").map(Number);
  return (
    <figure className={className}>
      <img
        src={image.src}
        alt={image.alt}
        width={w}
        height={h}
        loading={eager ? undefined : "lazy"}
        decoding="async"
        style={{ aspectRatio: image.ratio }}
        className="w-full h-auto object-cover"
      />
      {image.caption && (
        <figcaption className="text-xs font-mono text-muted-foreground/70 mt-2">{image.caption}</figcaption>
      )}
    </figure>
  );
};

/**
 * Film poster linking to where the film is actually published. No video is
 * embedded or autoplayed, so the page downloads nothing until a visitor
 * chooses to watch. Vertical films stay vertical.
 */
export const FilmPoster = ({ film }: { film: PortfolioFilm }) => {
  const vertical = film.orientation === "vertical";
  return (
    <figure className={vertical ? "w-full max-w-[320px]" : "w-full"}>
      <a
        href={film.watchUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch ${film.title} on ${film.platform} (opens in a new tab)`}
        className="group relative block overflow-hidden border border-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        style={{ aspectRatio: film.poster.ratio }}
      >
        <img
          src={film.poster.src}
          alt={film.poster.alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-background/90 text-foreground border border-border text-xs font-mono uppercase tracking-wider">
            <span aria-hidden="true">▶</span> Watch film <span aria-hidden="true">↗</span>
          </span>
        </span>
      </a>
      <figcaption className="mt-3 space-y-1">
        <span className="block text-foreground text-sm font-medium">{film.title}</span>
        <span className="block text-[11px] font-mono text-muted-foreground">
          {[film.durationLabel, `On ${film.platform}`].filter(Boolean).join(" · ")}
        </span>
        <span className="block text-muted-foreground text-xs font-light leading-relaxed pt-1">{film.description}</span>
      </figcaption>
    </figure>
  );
};

export const StatusBadge = ({ project }: { project: PortfolioProject }) => (
  <span
    className={`inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border ${
      project.status === "released" ? "border-accent/40 text-accent" : "border-border text-muted-foreground"
    }`}
  >
    {STATUS_LABEL[project.status]}
  </span>
);

/** Chapter header: number, title, discipline line, context and status. */
export const ProjectHeader = ({ project, large = false }: { project: PortfolioProject; large?: boolean }) => (
  <header className="mb-10 md:mb-12">
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
      <span className="text-muted-foreground text-xs tracking-[0.3em] uppercase">Project {project.number}</span>
      {project.context && (
        <span className="text-muted-foreground/70 text-xs tracking-[0.2em] uppercase">{project.context}</span>
      )}
      <StatusBadge project={project} />
    </div>
    <h2
      className={`heading-display text-foreground leading-[0.9] mb-4 ${
        large ? "text-5xl md:text-8xl lg:text-9xl" : "text-4xl md:text-6xl"
      }`}
    >
      {project.title}
    </h2>
    <p className="text-accent text-sm md:text-base font-light tracking-wide">{project.discipline}</p>
  </header>
);

/** Annotation column: objective, capabilities, credits, status note, links and CTA. */
export const ProjectNotes = ({ project }: { project: PortfolioProject }) => (
  <div className="space-y-8">
    {project.objective && (
      <div>
        <h3 className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-2">Objective</h3>
        <p className="text-foreground/70 font-light leading-relaxed">{project.objective}</p>
      </div>
    )}

    {project.capabilities.length > 0 && (
      <div>
        <h3 className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-3">Capabilities</h3>
        <ul className="flex flex-wrap gap-2">
          {project.capabilities.map((c) => (
            <li key={c} className="text-xs font-mono text-foreground/80 border border-border px-2 py-1">
              {c}
            </li>
          ))}
        </ul>
      </div>
    )}

    {project.credits && project.credits.length > 0 && (
      <div>
        <h3 className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-3">Credits</h3>
        <dl className="text-sm space-y-1">
          {project.credits.map((c) => (
            <div key={c.role} className="flex flex-wrap gap-x-3">
              <dt className="text-muted-foreground font-light">{c.role}</dt>
              <dd className="text-foreground">
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                    {c.name}
                  </a>
                ) : (
                  c.name
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    )}

    {project.statusNote && (
      <p className="text-xs font-mono text-muted-foreground border-l-2 border-border pl-4">{project.statusNote}</p>
    )}

    {project.commercialRelevance && (
      <div className="border-l-2 border-accent pl-6">
        <h3 className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-2">For your business</h3>
        <p className="text-foreground/80 font-light leading-relaxed text-sm">{project.commercialRelevance}</p>
      </div>
    )}

    <div className="flex flex-col gap-3 pt-2">
      {project.caseStudy && (
        <Link to={project.caseStudy.href} className="text-foreground text-sm tracking-widest uppercase hover:text-accent transition-colors">
          Explore the creative process: {project.caseStudy.label} →
        </Link>
      )}
      {project.externalLink && (
        <a
          href={project.externalLink.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
        >
          {project.externalLink.label} ↗
        </a>
      )}
      {project.cta && <EnquiryLink interest={project.cta.interest}>{project.cta.label} →</EnquiryLink>}
    </div>
  </div>
);
