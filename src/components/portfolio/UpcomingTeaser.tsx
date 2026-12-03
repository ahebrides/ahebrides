import type { UpcomingProject } from "@/data/portfolio";

/**
 * Typography-led teaser for upcoming work. Deliberately image-free until an
 * approved campaign image exists: no artwork is generated or borrowed for it.
 */
const UpcomingTeaser = ({ project }: { project: UpcomingProject }) => (
  <div className="relative overflow-hidden px-6 md:px-16 py-24 md:py-36">
    {/* Structural hairlines, the archive's motif. */}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className="absolute left-6 md:left-16 right-6 md:right-16 top-12 md:top-16 h-px bg-border" />
      <span className="absolute left-6 md:left-16 right-6 md:right-16 bottom-12 md:bottom-16 h-px bg-border" />
      <span className="absolute top-0 bottom-0 left-[62%] w-px bg-border/60 hidden md:block" />
    </div>
    <div className="relative max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16 items-end">
      <div className="md:col-span-7">
        <p className="text-accent text-xs tracking-[0.3em] uppercase mb-8">
          Upcoming · <span className="text-muted-foreground">{project.context}</span>
        </p>
        <h2 id={`${project.slug}-title`} className="heading-display text-foreground leading-[0.88] text-5xl md:text-8xl">
          {project.title}
          <span className="block text-foreground/35 text-4xl md:text-7xl mt-2">
            {project.subtitle}
          </span>
        </h2>
      </div>
      <div className="md:col-span-5">
        <p className="text-foreground/85 font-light text-xl md:text-2xl tracking-tight leading-snug mb-8">{project.tagline}</p>
        <p className="inline-flex items-center gap-3 border border-border px-4 py-2 text-[11px] font-mono uppercase tracking-[0.2em] text-foreground/80">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {project.statusLabel}
        </p>
        <p className="text-xs font-mono text-muted-foreground mt-6 leading-relaxed">
          Not yet released. No release date has been announced.
        </p>
      </div>
    </div>
  </div>
);

export default UpcomingTeaser;
