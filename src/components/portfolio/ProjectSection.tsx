import type { PortfolioProject } from "@/data/portfolio";
import { FilmPoster, MediaFrame, ProjectHeader, ProjectNotes } from "./ProjectParts";
import FeatureLayout from "./FeatureLayout";

/**
 * Each layout is a different editorial composition so the page has rhythm
 * rather than eight repeats of one card. All of them render every optional
 * field only when it exists.
 */

/** Large hero, asymmetric text and portrait column, then a contact-sheet strip. */
const CollectionLayout = ({ project }: { project: PortfolioProject }) => (
  <div className="py-24 md:py-32">
    <div className="px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <ProjectHeader project={project} large />
      </div>
    </div>

    {project.heroImage && <MediaFrame image={project.heroImage} className="w-full mb-16 md:mb-24" />}

    <div className="px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16">
        <div className="md:col-span-5 md:sticky md:top-12 self-start">
          <p className="text-foreground/80 font-light text-lg md:text-xl leading-relaxed mb-10">{project.intro}</p>
          <ProjectNotes project={project} />
        </div>
        {project.images && (
          <div className="md:col-span-7 grid grid-cols-2 gap-4 items-start">
            {project.images.map((img, i) => (
              <MediaFrame
                key={img.src}
                image={img}
                className={i === 0 ? "" : i === 1 ? "md:mt-24" : "col-span-2 md:col-span-1 md:-mt-24"}
              />
            ))}
          </div>
        )}
      </div>

      {project.developmentImages && (
        <div className="max-w-6xl mx-auto mt-16 md:mt-24">
          <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">Contact sheet</p>
          <div className="flex md:grid md:grid-cols-[2fr_1fr_1fr] gap-4 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-2">
            {project.developmentImages.map((img) => (
              <MediaFrame key={img.src} image={img} className="shrink-0 w-[70vw] sm:w-[45vw] md:w-auto snap-start" />
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

/** A connected series: the whole set first, then the pieces, credited prominently. */
const SeriesLayout = ({ project }: { project: PortfolioProject }) => {
  const [lead, ...rest] = project.images ?? [];
  return (
    <div className="bg-secondary px-6 md:px-16 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 mb-16 items-end">
          <div className="md:col-span-7">
            <ProjectHeader project={project} large />
            <p className="text-foreground/80 font-light text-lg md:text-xl leading-relaxed">{project.intro}</p>
          </div>
          {project.credits?.[0] && (
            <div className="md:col-span-5 border-l border-border pl-8">
              <p className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-2">{project.credits[0].role}</p>
              <p className="heading-display text-foreground text-3xl md:text-4xl">{project.credits[0].name}</p>
            </div>
          )}
        </div>

        {project.heroImage && <MediaFrame image={project.heroImage} className="mb-4" />}

        {lead && <MediaFrame image={lead} className="mb-4" />}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16 md:mb-24 items-start">
            {rest.map((img) => (
              <MediaFrame key={img.src} image={img} />
            ))}
          </div>
        )}

        <div className="max-w-3xl">
          <ProjectNotes project={project} />
        </div>
      </div>
    </div>
  );
};

/** Film-led: the vertical film beside the text, then stills in their own ratios. */
const FilmLayout = ({ project }: { project: PortfolioProject }) => (
  <div className="px-6 md:px-16 py-24 md:py-32">
    <div className="max-w-6xl mx-auto">
      <ProjectHeader project={project} large />

      <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-start mb-16 md:mb-24">
        {project.featuredFilm && (
          <div className="md:col-span-5 flex md:justify-start justify-center">
            <FilmPoster film={project.featuredFilm} />
          </div>
        )}
        <div className={project.featuredFilm ? "md:col-span-7" : "md:col-span-12"}>
          <p className="text-foreground/80 font-light text-lg md:text-xl leading-relaxed mb-10">{project.intro}</p>
          <ProjectNotes project={project} />
        </div>
      </div>

      {project.images && (
        <div className="grid grid-cols-3 gap-3 md:gap-4 items-end mb-4">
          {project.images.map((img) => (
            <MediaFrame key={img.src} image={img} />
          ))}
        </div>
      )}
      {project.developmentImages && (
        <div className="grid sm:grid-cols-2 gap-4 items-start">
          {project.developmentImages.map((img) => (
            <MediaFrame key={img.src} image={img} />
          ))}
        </div>
      )}
    </div>
  </div>
);

/** Text-only chapter for work in development. No placeholder imagery. */
export const NotesLayout = ({ project }: { project: PortfolioProject }) => (
  <div className="bg-background p-8 md:p-12 h-full">
    <ProjectHeader project={project} />
    <p className="text-foreground/80 font-light text-lg leading-relaxed mb-10">{project.intro}</p>
    <ProjectNotes project={project} />
  </div>
);

const ProjectSection = ({ project }: { project: PortfolioProject }) => {
  switch (project.layout) {
    case "collection":
      return <CollectionLayout project={project} />;
    case "series":
      return <SeriesLayout project={project} />;
    case "film":
      return <FilmLayout project={project} />;
    case "notes":
      return <NotesLayout project={project} />;
    case "feature":
      return <FeatureLayout project={project} />;
  }
};

export default ProjectSection;
