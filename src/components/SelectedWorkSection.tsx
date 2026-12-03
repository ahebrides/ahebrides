import { Link } from "react-router-dom";
import { PUBLISHED_PROJECTS, type PortfolioProject } from "@/data/portfolio";
import { PrimaryCta } from "@/components/EnquiryCta";

/**
 * SELECTED WORK.: a compact, curated door into the portfolio. The three
 * previews are the first three projects in src/data/portfolio.ts, so the
 * homepage always follows the portfolio's own order and metadata.
 */

const FEATURED = PUBLISHED_PROJECTS.slice(0, 3);
const MORE = PUBLISHED_PROJECTS.length - FEATURED.length;

const Preview = ({ project, lead = false }: { project: PortfolioProject; lead?: boolean }) => {
  const image = project.heroImage;
  const srcSet =
    image?.srcSmall && image.smallWidth && image.width
      ? `${image.srcSmall} ${image.smallWidth}w, ${image.src} ${image.width}w`
      : undefined;
  const titleClass = /[a-z]/.test(project.title) ? "as-written" : undefined;
  return (
    <Link
      to={`/portfolio#${project.slug}`}
      className="group block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <article className="h-full flex flex-col">
        {image && (
          <div className={`relative overflow-hidden bg-secondary ${lead ? "aspect-[4/3] md:aspect-auto md:flex-1 md:min-h-[420px]" : "aspect-[16/9]"}`}>
            <img
              src={image.src}
              srcSet={srcSet}
              sizes={lead ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: image.focus }}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        )}
        <div className="pt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-2">
              {project.number} · {project.previewLine ?? project.discipline}
            </p>
            <h3 className={`heading-display text-foreground leading-none ${lead ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"}`}>
              <span className={titleClass}>{project.title}</span>
            </h3>
          </div>
          <span aria-hidden="true" className="text-accent text-xl pt-5 group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </article>
    </Link>
  );
};

const SelectedWorkSection = () => (
  <section id="selected-work" aria-labelledby="selected-work-title" className="bg-background px-6 md:px-16 py-24 md:py-32">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-12 gap-8 md:gap-16 mb-12 md:mb-16 items-end">
        <h2 id="selected-work-title" className="md:col-span-5 heading-display text-foreground text-3xl md:text-5xl">
          SELECTED WORK.
        </h2>
        <div className="md:col-span-7 text-foreground/70 text-lg font-light leading-relaxed">
          <p className="text-foreground text-2xl md:text-3xl font-light tracking-tight mb-3">Ideas made visible.</p>
          <p>
            A selection of cinematic campaigns, original stories and creative experiments developed at the intersection
            of art, commerce and technology.
          </p>
        </div>
      </div>

      <ul className="grid md:grid-cols-12 gap-10 md:gap-8">
        {FEATURED.map((project, i) => (
          <li key={project.slug} className={i === 0 ? "md:col-span-7 md:row-span-2" : "md:col-span-5"}>
            <Preview project={project} lead={i === 0} />
          </li>
        ))}
      </ul>

      <div className="mt-14 md:mt-16 flex flex-col sm:flex-row sm:items-center gap-6">
        <PrimaryCta to="/portfolio">VIEW THE PORTFOLIO.</PrimaryCta>
        {MORE > 0 && (
          <p className="text-xs font-mono text-muted-foreground">
            {PUBLISHED_PROJECTS.length} projects in the full portfolio, including {MORE} more.
          </p>
        )}
      </div>
    </div>
  </section>
);

export default SelectedWorkSection;
