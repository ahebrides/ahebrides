import { Link } from "react-router-dom";
import {
  ARCHIVE_RING,
  ARCHIVE_TYPE_LABEL,
  connectionsOf,
  getEntity,
  type ArchiveEntity,
} from "@/data/creativeIndex";

/**
 * The editorial detail panel: preview, classification, status, description,
 * connected work with its relationship, and direct links. Only verified
 * destinations become actions.
 */

const Status = ({ entity }: { entity: ArchiveEntity }) =>
  entity.status ? (
    <span
      className={`inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border ${
        entity.unreleased ? "border-accent/50 text-accent" : "border-border text-muted-foreground"
      }`}
    >
      {entity.status}
    </span>
  ) : null;

const ctaClass =
  "inline-flex items-center justify-center min-h-[44px] px-5 text-xs tracking-[0.2em] font-medium uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function actionsFor(entity: ArchiveEntity) {
  const actions: { label: string; href: string; external?: boolean }[] = [];
  if (entity.href) {
    const label =
      entity.type === "project" ? "View project." : entity.type === "case-study" ? "Read the case study." : entity.hrefLabel ? `${entity.hrefLabel}.` : "Explore.";
    actions.push({ label, href: entity.href });
  }
  if (entity.type === "project") {
    const film = connectionsOf(entity.id).find((c) => c.label === "Released film" || c.label === "Community short film");
    if (film?.entity.external) actions.push({ label: "Watch the film.", href: film.entity.external.href, external: true });
  }
  if (entity.type === "film" && entity.external) actions.push({ label: "Watch the film.", href: entity.external.href, external: true });
  else if (entity.external) actions.push({ label: `${entity.external.label}.`, href: entity.external.href, external: true });
  return actions;
}

const ArchiveDetail = ({
  id,
  onSelect,
  headingLevel = "h2",
}: {
  id: string | null;
  onSelect: (id: string | null) => void;
  headingLevel?: "h2" | "h3";
}) => {
  const entity = getEntity(id ?? "ahebrides")!;
  const overview = entity.type === "studio";
  const connections = overview
    ? ARCHIVE_RING.map((rid) => ({ entity: getEntity(rid)!, label: getEntity(rid)!.status ?? "" }))
    : connectionsOf(entity.id);
  const Heading = headingLevel;
  const img = entity.image;

  return (
    <article aria-labelledby="archive-detail-title" className="flex flex-col gap-6">
      {img && (
        <figure key={img.src} className="explore-image bg-background">
          <img
            src={img.src}
            srcSet={img.srcSmall && img.smallWidth && img.width ? `${img.srcSmall} ${img.smallWidth}w, ${img.src} ${img.width}w` : undefined}
            sizes="(min-width: 1024px) 380px, 100vw"
            alt={img.alt}
            className="w-full h-auto max-h-[22rem] object-contain mx-auto"
            style={{ aspectRatio: img.ratio }}
          />
        </figure>
      )}

      <div>
        <p className="text-muted-foreground text-[11px] tracking-[0.25em] uppercase mb-3">
          {ARCHIVE_TYPE_LABEL[entity.type]}
          {entity.kind && <span className="normal-case tracking-normal font-mono text-[11px]"> · {entity.kind}</span>}
        </p>
        <Heading
          id="archive-detail-title"
          className={`heading-display text-foreground text-3xl leading-tight mb-4 ${entity.asWritten ? "as-written" : ""}`}
        >
          {overview ? "Everything connects." : entity.title}
        </Heading>
        <div className="mb-4">
          <Status entity={entity} />
        </div>
        <p className="text-foreground/75 font-light leading-relaxed">
          {overview
            ? "Choose a project to see what it connects to: the artists, artworks, films, characters, places and pages behind it. Every connection leads somewhere real."
            : entity.description}
        </p>
        {entity.meta && entity.meta.length > 0 && (
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 mt-5 text-xs font-mono">
            {entity.meta.map((m) => (
              <div key={m.label} className="contents">
                <dt className="text-muted-foreground uppercase tracking-wider">{m.label}</dt>
                <dd className="text-foreground/80">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {connections.length > 0 && (
        <section aria-labelledby="archive-connected-title">
          <h3 id="archive-connected-title" className="text-accent text-[11px] tracking-[0.25em] uppercase mb-3">
            {overview ? "The projects" : "Connected work"}
          </h3>
          <ul className="border-t border-border">
            {connections.map((c) => (
              <li key={c.entity.id} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => onSelect(c.entity.id === "ahebrides" ? null : c.entity.id)}
                  className="group w-full flex items-baseline justify-between gap-4 py-2.5 min-h-[44px] text-left hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
                >
                  <span className={`text-foreground group-hover:text-accent font-medium tracking-tight text-sm ${c.entity.asWritten ? "" : ""}`}>
                    {c.entity.title}
                  </span>
                  <span className="shrink-0 text-[10px] font-mono uppercase tracking-wider text-muted-foreground text-right">
                    {c.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!overview && (
        <div className="flex flex-wrap gap-3">
          {actionsFor(entity).map((a, i) =>
            a.external ? (
              <a
                key={a.href}
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${ctaClass} ${i === 0 ? "bg-foreground text-background hover:bg-accent" : "border border-foreground/40 text-foreground hover:border-foreground"}`}
              >
                {a.label} <span aria-hidden="true" className="ml-2">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link
                key={a.href}
                to={a.href}
                className={`${ctaClass} ${i === 0 ? "bg-foreground text-background hover:bg-accent" : "border border-foreground/40 text-foreground hover:border-foreground"}`}
              >
                {a.label}
              </Link>
            )
          )}
        </div>
      )}
    </article>
  );
};

export default ArchiveDetail;
