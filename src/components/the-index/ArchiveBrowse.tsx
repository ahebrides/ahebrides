import { ARCHIVE_TYPE_LABEL, type ArchiveEntity } from "@/data/creativeIndex";

/**
 * THE INDEX. Browse view: the same archive as an accessible, image-led grid.
 * Choosing an item opens its detail (connections included) without leaving
 * the view.
 */
const ArchiveBrowse = ({
  items,
  selected,
  onSelect,
}: {
  items: ArchiveEntity[];
  selected: string | null;
  onSelect: (id: string) => void;
}) =>
  items.length === 0 ? (
    <p className="py-24 text-center text-muted-foreground font-light">Nothing in the archive matches that yet.</p>
  ) : (
    <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-8 md:gap-y-10">
      {items.map((e) => {
        const img = e.image;
        const isSelected = e.id === selected;
        return (
          <li key={e.id}>
            <button
              type="button"
              onClick={() => onSelect(e.id)}
              aria-pressed={isSelected}
              className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span
                className={`relative block aspect-[4/3] overflow-hidden bg-secondary ${
                  isSelected ? "ring-1 ring-accent" : "ring-1 ring-border group-hover:ring-foreground/60"
                }`}
              >
                {img ? (
                  <img
                    src={img.srcSmall ?? img.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: img.focus }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                ) : (
                  <span className="absolute inset-0 flex items-end p-4 bg-background">
                    <span aria-hidden="true" className="absolute left-4 right-4 top-1/2 h-px bg-border" />
                    <span className="heading-display text-foreground text-lg leading-tight">{e.title}</span>
                  </span>
                )}
              </span>
              <span className="flex items-center gap-2 mt-3 flex-wrap">
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{ARCHIVE_TYPE_LABEL[e.type]}</span>
                {e.status && (
                  <span
                    className={`text-[10px] font-mono uppercase tracking-wider px-1.5 border ${
                      e.unreleased ? "border-accent/50 text-accent" : "border-border text-muted-foreground"
                    }`}
                  >
                    {e.status}
                  </span>
                )}
              </span>
              <span className={`block mt-1.5 text-foreground font-medium tracking-tight leading-snug ${e.asWritten ? "" : "uppercase text-sm"}`}>
                {e.title}
              </span>
              <span className="mt-1 text-foreground/60 font-light text-sm leading-relaxed line-clamp-2">{e.description}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );

export default ArchiveBrowse;
