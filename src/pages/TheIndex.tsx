import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { useFadeIn } from "@/hooks/useFadeIn";
import SiteNav from "@/components/SiteNav";
import FooterSection from "@/components/FooterSection";
import ArchiveExplore from "@/components/the-index/ArchiveExplore";
import ArchiveBrowse from "@/components/the-index/ArchiveBrowse";
import ArchiveDetail from "@/components/the-index/ArchiveDetail";
import {
  ARCHIVE_ENTITIES,
  ARCHIVE_PROJECT_FILTERS,
  ARCHIVE_RELATIONS,
  ARCHIVE_TYPES,
  ARCHIVE_TYPE_LABEL,
  connectionsOf,
  getEntity,
  inProject,
  matchesQuery,
  type ArchiveEntity,
  type ArchiveType,
} from "@/data/creativeIndex";

/**
 * THE INDEX.: an interconnected archive of the work, in two views that share
 * one selection and one set of filters.
 *
 * - Explore: a spatial map (Three.js where available, HTML otherwise).
 * - Browse: an accessible, searchable, image-led grid.
 *
 * Selection and view live in the query string (?view=browse&item=erased),
 * written with history.replaceState so choosing an item never scrolls the
 * page. The prerendered page holds the full archive as plain links.
 */

type Mode = "explore" | "browse";

const ENTRIES = ARCHIVE_ENTITIES.filter((e) => e.type !== "studio");

const TheIndex = () => {
  const containerRef = useFadeIn();
  const [mode, setMode] = useState<Mode>("explore");
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<ArchiveType | "all">("all");
  const [project, setProject] = useState<string>("all");
  const [desktop, setDesktop] = useState(true);
  // Phones get Browse only: the map is not comfortable below tablet width.
  const [narrow, setNarrow] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  // Client-only: read the query string, pick the default view for the screen.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const view = params.get("view");
    const item = params.get("item");
    const mq = window.matchMedia("(min-width: 1024px)");
    const small = window.matchMedia("(max-width: 767px)");
    const onChange = () => {
      setDesktop(mq.matches);
      setNarrow(small.matches);
    };
    onChange();
    mq.addEventListener?.("change", onChange);
    small.addEventListener?.("change", onChange);
    if (view === "browse" || view === "explore") setMode(view);
    if (item && getEntity(item)) setSelected(item === "ahebrides" ? null : item);
    return () => {
      mq.removeEventListener?.("change", onChange);
      small.removeEventListener?.("change", onChange);
    };
  }, []);

  const view: Mode = narrow ? "browse" : mode;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set("view", view);
    if (selected) params.set("item", selected);
    else params.delete("item");
    window.history.replaceState(window.history.state, "", `${window.location.pathname}?${params.toString()}`);
  }, [view, selected]);

  const opener = useRef<HTMLElement | null>(null);
  const select = useCallback(
    (id: string | null) => {
      setSelected(id);
      if (!desktop && id) {
        if (!sheetOpen) opener.current = document.activeElement as HTMLElement | null;
        setSheetOpen(true);
      }
    },
    [desktop, sheetOpen]
  );

  const isMatch = useCallback(
    (e: ArchiveEntity) =>
      e.type === "studio" ||
      ((type === "all" || e.type === type) && (project === "all" || inProject(e, project)) && matchesQuery(e, query)),
    [type, project, query]
  );
  const results = useMemo(() => ENTRIES.filter(isMatch), [isMatch]);
  const filtering = query.trim() !== "" || type !== "all" || project !== "all";

  const labels = useMemo(() => new Map(selected ? connectionsOf(selected).map((c) => [c.entity.id, c.label]) : []), [selected]);
  const relationLabel = useCallback((id: string) => labels.get(id), [labels]);

  const reset = () => {
    setSelected(null);
    setQuery("");
    setType("all");
    setProject("all");
  };

  const selectClass =
    "h-11 bg-background border border-border px-3 text-sm text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent";

  return (
    <div ref={containerRef} className="bg-background text-foreground">
      <SiteNav />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {/* HEADER */}
        <section aria-labelledby="the-index-title" className="px-6 md:px-16 pt-10 md:pt-16 pb-10 md:pb-14">
          <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 md:gap-16 items-end">
            <div className="md:col-span-7">
              <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">A.HEBRIDES. / Creative archive</p>
              <h1 id="the-index-title" className="heading-display text-foreground text-5xl md:text-8xl leading-[0.9] mb-6">
                THE INDEX.
              </h1>
              <p className="text-foreground text-2xl md:text-3xl font-light tracking-tight leading-snug">
                Everything starts somewhere. Everything connects.
              </p>
            </div>
            <div className="md:col-span-5">
              <p className="text-foreground/70 font-light text-lg leading-relaxed mb-4">
                An evolving archive of films, artworks, campaigns, characters, environments and ideas. Explore the
                connections behind the work of A.HEBRIDES.
              </p>
              <p className="text-xs font-mono text-muted-foreground">
                {ENTRIES.length} entries · {ARCHIVE_RELATIONS.length} connections · Films. Art. Ideas. Experiments.
              </p>
            </div>
          </div>
        </section>

        {/* CONTROLS */}
        <div className="md:sticky md:top-16 z-30 bg-background/95 backdrop-blur-sm border-y border-border px-6 md:px-16">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3 py-3">
            <div role="group" aria-label="View" className="hidden md:flex border border-border">
              {(["explore", "browse"] as Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={view === m}
                  onClick={() => setMode(m)}
                  className={`h-11 px-5 text-xs tracking-[0.25em] uppercase transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent ${
                    view === m ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {m === "explore" ? "Explore" : "Browse"}
                </button>
              ))}
            </div>
            <label className="flex-1 min-w-[12rem] basis-full md:basis-auto">
              <span className="sr-only">Search the archive</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search titles, artists, projects…"
                className="w-full h-11 bg-background border border-border px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
              />
            </label>
            <div className="grid grid-cols-2 gap-3 w-full md:w-auto md:flex">
            <label>
              <span className="sr-only">Filter by type</span>
              <select value={type} onChange={(e) => setType(e.target.value as ArchiveType | "all")} className={`${selectClass} w-full md:w-auto`}>
                <option value="all">All types</option>
                {ARCHIVE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {ARCHIVE_TYPE_LABEL[t]}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Filter by project</span>
              <select value={project} onChange={(e) => setProject(e.target.value)} className={`${selectClass} w-full md:w-auto md:max-w-[14rem]`}>
                <option value="all">All projects</option>
                {ARCHIVE_PROJECT_FILTERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
            </div>
            <button
              type="button"
              onClick={reset}
              disabled={!selected && !filtering}
              className="h-11 px-4 text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground disabled:opacity-40 focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
            >
              Overview
            </button>
            <p aria-live="polite" className="text-xs font-mono text-muted-foreground ml-auto">
              {filtering ? `${results.length} of ${ENTRIES.length}` : `${ENTRIES.length} entries`}
            </p>
          </div>
        </div>

        {/* ARCHIVE */}
        <section aria-label={view === "explore" ? "Explore the archive" : "Browse the archive"} className="px-6 md:px-16 py-8 md:py-10">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_380px] gap-8 lg:gap-12">
            <div className="min-w-0">
              {view === "explore" ? (
                <>
                  {filtering && (
                    <div className="mb-4">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-2">Matches</p>
                      <ul className="flex flex-wrap gap-2">
                        {results.slice(0, 12).map((e) => (
                          <li key={e.id}>
                            <button
                              type="button"
                              onClick={() => select(e.id)}
                              className="min-h-[36px] px-3 border border-border text-sm hover:border-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
                            >
                              {e.title}
                            </button>
                          </li>
                        ))}
                        {results.length === 0 && <li className="text-sm text-muted-foreground">No matches.</li>}
                      </ul>
                    </div>
                  )}
                  <div className="relative h-[70vh] min-h-[480px] md:min-h-[600px] border border-border bg-background">
                    <ArchiveExplore selected={selected} onSelect={select} isMatch={isMatch} relationLabel={relationLabel} />
                    {selected && (
                      <button
                        type="button"
                        onClick={() => select(null)}
                        className="absolute left-3 top-3 z-20 h-10 px-4 bg-background/90 border border-border text-[11px] tracking-[0.2em] uppercase hover:border-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
                      >
                        ← Overview
                      </button>
                    )}
                  </div>
                  <p className="text-xs font-mono text-muted-foreground mt-3">
                    Select a project to open its connections. Every item is also reachable with the keyboard, and in Browse.
                  </p>
                </>
              ) : (
                <ArchiveBrowse items={results} selected={selected} onSelect={select} />
              )}
            </div>

            {desktop && (
              <aside aria-label="Selected item" className="hidden lg:block">
                <div className="sticky top-36 max-h-[calc(100vh-10rem)] overflow-y-auto pr-1 pb-6">
                  <ArchiveDetail id={selected} onSelect={select} />
                </div>
              </aside>
            )}
          </div>
        </section>

        {/* THE FULL ARCHIVE, as plain links (also what the prerendered page carries). */}
        <section aria-labelledby="archive-list-title" className="px-6 md:px-16 pb-24">
          <div className="max-w-7xl mx-auto border-t border-border pt-10">
            <details>
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 min-h-[44px]">
                <h2 id="archive-list-title" className="heading-display text-foreground text-2xl md:text-3xl">
                  The archive, in full.
                </h2>
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{ENTRIES.length} entries +</span>
              </summary>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
                {ARCHIVE_TYPES.map((t) => {
                  const items = ENTRIES.filter((e) => e.type === t);
                  if (!items.length) return null;
                  return (
                    <div key={t}>
                      <h3 className="text-accent text-[11px] tracking-[0.25em] uppercase mb-3">{ARCHIVE_TYPE_LABEL[t]}</h3>
                      <ul className="space-y-2">
                        {items.map((e) => (
                          <li key={e.id} className="text-sm">
                            {e.href ? (
                              <Link to={e.href} className="text-foreground/85 hover:text-accent">
                                {e.title}
                              </Link>
                            ) : (
                              <span className="text-foreground/85">{e.title}</span>
                            )}
                            {e.unreleased && <span className="text-[10px] font-mono uppercase text-muted-foreground"> · {e.status}</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </details>
          </div>
        </section>
      </main>

      {/* Mobile and tablet: the detail opens as a sheet. */}
      {!desktop && (
        <Dialog.Root open={sheetOpen} onOpenChange={setSheetOpen}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-[60] bg-background/70" />
            <Dialog.Content
              aria-describedby={undefined}
              onCloseAutoFocus={(e) => {
                e.preventDefault();
                opener.current?.focus();
              }}
              className="archive-sheet fixed inset-x-0 bottom-0 z-[61] max-h-[88dvh] overflow-y-auto bg-secondary border-t border-border px-6 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] focus:outline-none"
            >
              <div className="flex items-center justify-between mb-4">
                <Dialog.Title className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground">THE INDEX.</Dialog.Title>
                <Dialog.Close className="min-h-[44px] px-3 text-xs tracking-[0.2em] uppercase hover:text-accent">Close ✕</Dialog.Close>
              </div>
              <ArchiveDetail id={selected} onSelect={select} headingLevel="h3" />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}

      <FooterSection />
    </div>
  );
};

export default TheIndex;
