import type { PortfolioChapter, PortfolioImage, PortfolioProject } from "@/data/portfolio";
import { FilmPoster, MediaFrame, ProjectHeader, ProjectNotes } from "./ProjectParts";

/**
 * Long-form, chaptered presentation for major projects (AILLEURS., THE COUNTER.,
 * NPCs.). Each chapter picks a composition, so the three projects share one
 * system but keep their own rhythm and mood.
 */

const ratioOf = (img: PortfolioImage) => {
  const [w, h] = img.ratio.split("/").map(Number);
  return w / h;
};

/**
 * Justified row: every image keeps its native ratio and all share one height,
 * so a square, a portrait and a widescreen frame can sit side by side without
 * cropping. Stacks to one column on small screens.
 */
const MAX_ROW_HEIGHT = 720;

export const JustifiedRow = ({ media, stackOnMobile = true }: { media: PortfolioImage[]; stackOnMobile?: boolean }) => {
  // Cap the row width so tall portrait rows never exceed ~720px in height.
  const totalRatio = media.reduce((sum, img) => sum + ratioOf(img), 0);
  return (
    <div
      className={`mx-auto flex gap-3 md:gap-4 items-start ${stackOnMobile ? "flex-col sm:flex-row" : "flex-row"}`}
      style={{ maxWidth: `${Math.round(totalRatio * MAX_ROW_HEIGHT)}px` }}
    >
      {media.map((img) => (
        <div key={img.src} className="w-full sm:w-auto min-w-0" style={{ flex: `${ratioOf(img)} 1 0%` }}>
          <MediaFrame image={img} sizes={`(min-width: 768px) ${Math.round(70 / media.length)}vw, 100vw`} />
        </div>
      ))}
    </div>
  );
};

const ChapterHeading = ({ project, chapter }: { project: PortfolioProject; chapter: PortfolioChapter }) => (
  <div className="mb-8">
    <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-3">
      {chapter.number} · <span className={/[a-z]/.test(project.title) ? "as-written" : undefined}>{project.title}</span>
    </p>
    <h3 id={`${project.slug}-${chapter.id}`} className="scroll-mt-[5.5rem] heading-display text-foreground text-2xl lg:text-4xl leading-tight">
      {chapter.title}
    </h3>
  </div>
);

const Body = ({ chapter, large = false }: { chapter: PortfolioChapter; large?: boolean }) =>
  chapter.body ? (
    <div className={`space-y-5 font-light leading-relaxed ${large ? "text-foreground/80 text-lg" : "text-foreground/70"}`}>
      {chapter.body.map((p) => (
        <p key={p.slice(0, 32)}>{p}</p>
      ))}
    </div>
  ) : null;

const Note = ({ chapter }: { chapter: PortfolioChapter }) =>
  chapter.note ? (
    <p className="text-xs font-mono text-muted-foreground border-l-2 border-border pl-4 mt-6">{chapter.note}</p>
  ) : null;

const Chapter = ({ project, chapter }: { project: PortfolioProject; chapter: PortfolioChapter }) => {
  const media = chapter.media ?? [];
  const labelId = `${project.slug}-${chapter.id}`;

  switch (chapter.composition) {
    case "split":
    case "split-reverse": {
      const reverse = chapter.composition === "split-reverse";
      return (
        <section aria-labelledby={labelId} className="px-6 md:px-16 py-16 md:py-24">
          <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16 items-center">
            <div className={`md:col-span-5 ${reverse ? "md:order-2" : ""}`}>
              <ChapterHeading project={project} chapter={chapter} />
              <Body chapter={chapter} large />
              <Note chapter={chapter} />
            </div>
            <div className={`md:col-span-7 ${reverse ? "md:order-1" : ""}`}>
              {media.length === 1 ? (
                <MediaFrame
                  image={media[0]}
                  sizes="(min-width: 768px) 55vw, 100vw"
                  className={
                    ratioOf(media[0]) < 0.8 ? "max-w-sm mx-auto" : ratioOf(media[0]) < 1.2 ? "max-w-lg mx-auto" : ""
                  }
                />
              ) : (
                <JustifiedRow media={media} />
              )}
            </div>
          </div>
        </section>
      );
    }

    case "full":
      return (
        <section aria-labelledby={labelId} className="py-16 md:py-24">
          <div className="px-6 md:px-16">
            <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16 mb-12">
              <div className="md:col-span-5">
                <ChapterHeading project={project} chapter={chapter} />
              </div>
              <div className="md:col-span-7 md:pt-8">
                <Body chapter={chapter} large />
                <Note chapter={chapter} />
              </div>
            </div>
          </div>
          {media.map((img) => (
            <MediaFrame key={img.src} image={img} sizes="100vw" className="w-full [&_figcaption]:px-6 md:[&_figcaption]:px-16" />
          ))}
        </section>
      );

    case "pair":
    case "trio":
      return (
        <section aria-labelledby={labelId} className="px-6 md:px-16 py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-12 gap-10 md:gap-16 mb-12">
              <div className="md:col-span-5">
                <ChapterHeading project={project} chapter={chapter} />
              </div>
              <div className="md:col-span-7 md:pt-8">
                <Body chapter={chapter} />
                <Note chapter={chapter} />
              </div>
            </div>
            <JustifiedRow media={media} />
          </div>
        </section>
      );

    case "sequence":
      return (
        <section aria-labelledby={labelId} className="py-16 md:py-24">
          <div className="px-6 md:px-16">
            <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16 mb-12">
              <div className="md:col-span-5">
                <ChapterHeading project={project} chapter={chapter} />
              </div>
              <div className="md:col-span-7 md:pt-8">
                <Body chapter={chapter} />
              </div>
            </div>
          </div>
          <ol
            aria-label={`${chapter.title} image sequence`}
            className="flex gap-3 md:gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 md:scroll-px-16 px-6 md:px-16 pb-4 [scrollbar-width:thin]"
          >
            {media.map((img) => (
              <li key={img.src} className="shrink-0 w-[68vw] sm:w-[40vw] md:w-[22vw] lg:w-[19vw] max-w-[320px] snap-start">
                <MediaFrame image={img} sizes="(min-width: 768px) 22vw, 68vw" />
              </li>
            ))}
          </ol>
          <p className="px-6 md:px-16 text-[11px] font-mono text-muted-foreground/70 md:hidden">Scroll sideways to follow the route.</p>
        </section>
      );

    case "film": {
      const film = chapter.film ?? project.featuredFilm;
      return (
        <section aria-labelledby={labelId} className="px-6 md:px-16 py-16 md:py-24">
          <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16 items-center">
            {film && (
              <div className="md:col-span-5 flex justify-center md:justify-start">
                <FilmPoster film={film} />
              </div>
            )}
            <div className={film ? "md:col-span-7" : "md:col-span-12"}>
              <ChapterHeading project={project} chapter={chapter} />
              <Body chapter={chapter} large />
              <Note chapter={chapter} />
              {media.length > 0 && (
                <div className="mt-10 max-w-[16rem]">
                  <JustifiedRow media={media} stackOnMobile={false} />
                </div>
              )}
            </div>
          </div>
        </section>
      );
    }

    case "lists":
      return (
        <section aria-labelledby={labelId} className="px-6 md:px-16 py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-12 gap-10 md:gap-16 mb-12">
              <div className="md:col-span-5">
                <ChapterHeading project={project} chapter={chapter} />
              </div>
              <div className="md:col-span-7 md:pt-8">
                <Body chapter={chapter} />
              </div>
            </div>
            {media.length > 0 && (
              <div className="mb-12">
                <JustifiedRow media={media} />
              </div>
            )}
            {chapter.lists && (
              <div className={`grid gap-px bg-border ${chapter.lists.length > 1 ? "md:grid-cols-2" : ""}`}>
                {chapter.lists.map((list) => (
                  <div key={list.heading} className="bg-background p-8 md:p-10">
                    <h4 className="text-accent text-xs tracking-widest uppercase mb-5">{list.heading}</h4>
                    <ul className="space-y-3">
                      {list.items.map((item) => (
                        <li key={item} className="flex gap-3 text-foreground/80 font-light leading-relaxed">
                          <span aria-hidden="true" className="text-muted-foreground">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            <Note chapter={chapter} />
          </div>
        </section>
      );

    case "words":
      return (
        <section aria-labelledby={labelId} className="px-6 md:px-16 py-16 md:py-24">
          <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16 items-start">
            <div className="md:col-span-6">
              <ChapterHeading project={project} chapter={chapter} />
              <Body chapter={chapter} large />
              <Note chapter={chapter} />
            </div>
            {chapter.words && (
              <ul aria-label="Themes" className="md:col-span-6 md:pl-8 lg:pl-12 md:border-l border-border space-y-1">
                {chapter.words.map((w, i) => (
                  <li
                    key={w}
                    className={`heading-display text-3xl md:text-[1.75rem] lg:text-5xl leading-tight break-words ${
                      i % 2 === 0 ? "text-foreground" : "text-foreground/40"
                    }`}
                  >
                    {w}.
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      );
  }
};

const FeatureLayout = ({ project }: { project: PortfolioProject }) => (
  <div>
    <div className="px-6 md:px-16 pt-24 md:pt-32 pb-12 md:pb-16">
      <div className="max-w-6xl mx-auto">
        <ProjectHeader project={project} large />
        <p className="text-foreground/80 font-light text-lg md:text-xl leading-relaxed max-w-3xl">{project.intro}</p>
      </div>
    </div>

    {project.heroImage && (
      <MediaFrame
        image={project.heroImage}
        sizes="100vw"
        className="w-full [&_figcaption]:px-6 md:[&_figcaption]:px-16"
      />
    )}

    {project.chapters?.map((chapter) => (
      <Chapter key={chapter.id} project={project} chapter={chapter} />
    ))}

    <div className="px-6 md:px-16 pb-24 md:pb-32">
      <div className="max-w-6xl mx-auto border-t border-border pt-12 md:pt-16 grid md:grid-cols-12 gap-10">
        <p className="md:col-span-4 text-muted-foreground text-xs tracking-[0.3em] uppercase">
          <span className={/[a-z]/.test(project.title) ? "as-written" : undefined}>{project.title}</span> · Notes
        </p>
        <div className="md:col-span-8">
          <ProjectNotes project={project} />
        </div>
      </div>
    </div>
  </div>
);

export default FeatureLayout;
