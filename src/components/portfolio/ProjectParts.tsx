import { Link } from "react-router-dom";
import { EnquiryLink } from "@/components/EnquiryCta";
import {
  STATUS_LABEL,
  type PortfolioFilm,
  type PortfolioImage,
  type PortfolioProject,
} from "@/data/portfolio";
import { formatFilmDate } from "@/data/motion";

/** Image at its native aspect ratio, lazy-loaded, responsive, with an optional mono caption. */
export const MediaFrame = ({
  image,
  eager = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
  fill = false,
  className = "",
}: {
  image: PortfolioImage;
  eager?: boolean;
  /** Layout width hint for the browser's srcset choice. */
  sizes?: string;
  /** Fill the parent's height (parent sets the frame); crops with `image.focus`. */
  fill?: boolean;
  className?: string;
}) => {
  const [rw, rh] = image.ratio.split("/").map(Number);
  const srcSet =
    image.srcSmall && image.smallWidth && image.width
      ? `${image.srcSmall} ${image.smallWidth}w, ${image.src} ${image.width}w`
      : undefined;
  return (
    <figure className={className}>
      <img
        src={image.src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={image.alt}
        width={image.width ?? rw}
        height={image.width ? Math.round((image.width * rh) / rw) : rh}
        loading={eager ? undefined : "lazy"}
        decoding="async"
        style={{ aspectRatio: fill ? undefined : image.ratio, objectPosition: image.focus }}
        className={fill ? "w-full h-full object-cover" : "w-full h-auto object-cover"}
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
export const FilmPoster = ({ film, className }: { film: PortfolioFilm; className?: string }) => {
  if (!film.poster) return null;
  const vertical = film.orientation === "vertical";
  return (
    <figure className={className ?? (vertical ? "w-full max-w-[320px]" : "w-full")}>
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
          srcSet={
            film.poster.srcSmall && film.poster.smallWidth && film.poster.width
              ? `${film.poster.srcSmall} ${film.poster.smallWidth}w, ${film.poster.src} ${film.poster.width}w`
              : undefined
          }
          sizes="320px"
          alt={film.poster.alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors flex items-start justify-end p-3">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-background/90 text-foreground border border-border text-xs font-mono uppercase tracking-wider">
            <span aria-hidden="true">▶</span> Watch film <span aria-hidden="true">↗</span>
          </span>
        </span>
      </a>
      <figcaption className="mt-3 space-y-1">
        <span className="block text-foreground text-sm font-medium">{film.title}</span>
        <span className="block text-[11px] font-mono text-muted-foreground">
          {[film.durationLabel, formatFilmDate(film.uploadDate), `On ${film.platform}`].filter(Boolean).join(" · ")}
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
      {project.classification && (
        <span className="text-muted-foreground/70 text-xs tracking-[0.2em] uppercase">{project.classification}</span>
      )}
      {project.context && (
        <span className="text-muted-foreground/70 text-xs tracking-[0.2em] uppercase">{project.context}</span>
      )}
      <StatusBadge project={project} />
    </div>
    {project.subtitle && (
      <p className="text-foreground/70 text-xs md:text-sm tracking-[0.3em] uppercase mb-4">{project.subtitle}</p>
    )}
    <h2
      className={`heading-display text-foreground leading-[0.9] mb-4 ${
        large ? "text-5xl md:text-8xl lg:text-9xl" : "text-4xl md:text-6xl"
      }`}
    >
      <span className={/[a-z]/.test(project.title) ? "as-written" : undefined}>{project.title}</span>
    </h2>
    {project.tagline && (
      <p className="text-foreground text-2xl md:text-4xl font-light tracking-tight leading-snug mb-4 max-w-3xl">
        {project.tagline}
      </p>
    )}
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

    {project.facts && project.facts.length > 0 && (
      <div>
        <h3 className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-3">Specification</h3>
        <dl className="text-sm space-y-1">
          {project.facts.map((f) => (
            <div key={f.label} className="flex flex-wrap gap-x-3">
              <dt className="text-muted-foreground font-light">{f.label}</dt>
              <dd className="text-foreground">{f.value}</dd>
            </div>
          ))}
        </dl>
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
        <h3 className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-2">
          {project.relevanceHeading ?? "For your business"}
        </h3>
        <p className="text-foreground/80 font-light leading-relaxed text-sm">{project.commercialRelevance}</p>
      </div>
    )}

    {project.disclaimer && (
      <p className="text-[11px] font-mono text-muted-foreground/80 leading-relaxed">{project.disclaimer}</p>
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
