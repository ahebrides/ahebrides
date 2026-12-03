import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { SITE_NAVIGATION, type NavDestination, type NavNode } from "@/data/siteNavigation";
import CinematicPreview from "./CinematicPreview";
import SmartLink from "./SmartLink";
import MenuIcon from "./MenuIcon";

/**
 * EXPLORE THE STUDIO.: the site's immersive navigation.
 *
 * Three behaviours are kept visibly distinct:
 *   1. Preview  – hovering or focusing anything updates the cinematic preview.
 *   2. Expand   – buttons (aria-expanded) reveal deeper levels in place.
 *   3. Navigate – links (real routes and anchors) close the menu and go.
 *
 * Desktop (1024px and up): Destinations | Discover | Preview.
 * Below 1024px: a vertical accordion with drill-down levels.
 * Built on Radix Dialog: focus trap, Escape, focus return, scroll lock; the
 * page behind is also made inert while the menu is open.
 */

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const useMedia = (query: string) => {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
};

const Label = ({ node }: { node: NavNode }) => (
  <span className={node.asWritten ? "as-written" : undefined}>{node.label}</span>
);

const PlusMinus = ({ open }: { open: boolean }) => (
  <span aria-hidden="true" className="relative inline-block w-3 h-3 shrink-0">
    <span className="absolute left-0 right-0 top-1/2 h-px bg-current" />
    <span className={`absolute top-0 bottom-0 left-1/2 w-px bg-current transition-transform duration-200 ${open ? "scale-y-0" : ""}`} />
  </span>
);

/** List of a destination's children, with in-place disclosure of deeper levels. */
const DiscoverList = ({
  dest,
  expanded,
  setExpanded,
  onPreview,
  onNavigate,
  mobile,
  enhance,
}: {
  dest: NavDestination;
  expanded: string | null;
  setExpanded: (id: string | null) => void;
  onPreview: (n: NavNode) => void;
  onNavigate: () => void;
  mobile: boolean;
  enhance: boolean;
}) => {
  const children = dest.children ?? [];
  if (children.length === 0) {
    return (
      <div className="py-4">
        {dest.description && <p className="text-foreground/70 font-light leading-relaxed max-w-sm mb-6">{dest.description}</p>}
        <SmartLink
          href={dest.href}
          onClick={onNavigate}
          className="inline-flex items-center gap-3 min-h-[44px] text-sm tracking-widest uppercase text-foreground border-b border-accent hover:text-accent transition-colors"
        >
          Visit <Label node={dest} /> <span aria-hidden="true">→</span>
        </SmartLink>
      </div>
    );
  }
  return (
    <ol className="border-t border-border">
      {children.map((child, i) => {
        const isOpen = expanded === child.id;
        const panelId = `explore-${child.id}-chapters`;
        return (
          <li key={child.id} className="border-b border-border explore-item" style={{ animationDelay: `${120 + i * 30}ms` }}>
            <div className="flex items-stretch">
              <SmartLink
                href={child.href}
                onClick={onNavigate}
                onMouseEnter={() => onPreview(child)}
                onFocus={() => onPreview(child)}
                className="group flex-1 min-w-0 flex items-baseline gap-4 py-3 min-h-[48px] pr-3 focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-accent"
              >
                <span className="text-[11px] font-mono text-muted-foreground w-7 shrink-0">{child.number ?? String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 min-w-0">
                  <span className="block text-foreground text-base xl:text-lg font-medium tracking-tight group-hover:text-accent transition-colors">
                    <Label node={child} />
                  </span>
                  {child.note && <span className="block text-[10px] font-mono uppercase tracking-wider text-muted-foreground mt-1">{child.note}</span>}
                </span>
                <span aria-hidden="true" className="text-accent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">→</span>
              </SmartLink>
              {child.children && child.children.length > 0 && (
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => {
                    setExpanded(isOpen ? null : child.id);
                    onPreview(child);
                  }}
                  onFocus={() => onPreview(child)}
                  className="shrink-0 flex items-center gap-2 min-w-[44px] min-h-[44px] px-3 text-[11px] font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground border-l border-border focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-accent"
                >
                  <span className="hidden sm:inline">{isOpen ? "Hide" : "Chapters"}</span>
                  <span className="sr-only">{isOpen ? "Hide chapters of" : "Show chapters of"} {child.label}</span>
                  <PlusMinus open={isOpen} />
                </button>
              )}
            </div>
            {isOpen && child.children && (
              <div id={panelId} className="explore-drill pb-4 pl-4 sm:pl-11">
                {mobile && (
                  <div className="mb-4">
                    <CinematicPreview node={child} enhance={enhance} onNavigate={onNavigate} compact />
                  </div>
                )}
                <ol className="border-l border-accent/40">
                  {child.children.map((chapter) => (
                    <li key={chapter.id}>
                      <SmartLink
                        href={chapter.href}
                        onClick={onNavigate}
                        onMouseEnter={() => onPreview(chapter)}
                        onFocus={() => onPreview(chapter)}
                        className="group flex items-baseline gap-3 pl-4 py-2 min-h-[44px] text-sm text-foreground/80 hover:text-accent transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
                      >
                        {chapter.number && <span className="text-[10px] font-mono text-muted-foreground w-6 shrink-0">{chapter.number}</span>}
                        <span>{chapter.label}</span>
                      </SmartLink>
                    </li>
                  ))}
                </ol>
                <button
                  type="button"
                  onClick={() => setExpanded(null)}
                  className="mt-2 ml-4 min-h-[44px] text-[11px] font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground"
                >
                  ← Back to all {dest.label.toLowerCase()}
                </button>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
};

const ExploreOverlay = ({ open, onOpenChange }: Props) => {
  const { pathname } = useLocation();
  const desktop = useMedia("(min-width: 1024px)");
  const finePointer = useMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const enhance = desktop && finePointer && !reducedMotion;

  const currentDest = useMemo(
    () => SITE_NAVIGATION.find((d) => d.match(pathname)) ?? SITE_NAVIGATION.find((d) => d.id === "portfolio")!,
    [pathname]
  );
  const [selectedId, setSelectedId] = useState(currentDest.id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [preview, setPreview] = useState<NavNode>(currentDest);
  const navigated = useRef(false);
  const selectedButton = useRef<HTMLButtonElement | null>(null);

  const selected = SITE_NAVIGATION.find((d) => d.id === selectedId) ?? currentDest;

  // Each opening starts from the page the visitor is on.
  useEffect(() => {
    if (!open) return;
    navigated.current = false;
    setSelectedId(currentDest.id);
    setMobileOpenId(null);
    setExpanded(null);
    setPreview(currentDest);
  }, [open, currentDest]);

  // Make the page behind inert while the menu is open.
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;
    if (open) root.setAttribute("inert", "");
    return () => root.removeAttribute("inert");
  }, [open]);

  const select = (dest: NavDestination) => {
    setSelectedId(dest.id);
    setExpanded(null);
    setPreview(dest);
  };

  const onNavigate = () => {
    navigated.current = true;
    document.getElementById("root")?.removeAttribute("inert");
    onOpenChange(false);
  };

  return (
    <Dialog.Portal>
      {/* The overlay also carries Radix's scroll lock for the page behind. */}
      <Dialog.Overlay className="fixed inset-0 z-50 bg-background/80" />
      <Dialog.Content
        aria-describedby={undefined}
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (selectedButton.current ?? (e.currentTarget as HTMLElement).querySelector<HTMLElement>("button, a"))?.focus();
        }}
        onCloseAutoFocus={(e) => {
          // After navigating, focus moves to the destination instead (useScrollToHash).
          if (navigated.current) e.preventDefault();
        }}
        className="explore-overlay fixed inset-0 z-50 bg-background text-foreground flex flex-col focus:outline-none"
        style={{
          height: "100dvh",
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
          paddingLeft: "env(safe-area-inset-left)",
          paddingRight: "env(safe-area-inset-right)",
        }}
      >
        {/* Top bar mirrors the site header, so MENU becomes CLOSE in place. */}
        <div className="h-16 shrink-0 px-6 md:px-16 flex items-center justify-between gap-6 border-b border-border/60">
          <Link to="/" onClick={onNavigate} className="inline-flex items-center h-11 heading-display text-foreground text-lg tracking-tight hover:text-foreground/80">
            A. HEBRIDES.<span className="sr-only"> Home</span>
          </Link>
          <Dialog.Title className="hidden md:block text-[11px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
            Explore the studio.
          </Dialog.Title>
          <Dialog.Close className="inline-flex items-center gap-3 h-11 -mr-2 px-2 text-[13px] font-medium tracking-[0.2em] uppercase text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent">
            Close <MenuIcon open />
          </Dialog.Close>
        </div>

        {desktop ? (
          <div className="flex-1 min-h-0 grid grid-cols-12">
            {/* AREA 01: DESTINATIONS */}
            <nav aria-label="Destinations" className="col-span-4 min-h-0 overflow-y-auto px-6 md:px-16 lg:pr-6 xl:pr-8 py-8 border-r border-border/60">
              <ol className="space-y-1">
                {SITE_NAVIGATION.map((dest, i) => {
                  const isSelected = dest.id === selected.id;
                  const isCurrent = dest.match(pathname);
                  return (
                    <li key={dest.id} className="explore-item flex flex-wrap items-center gap-x-3" style={{ animationDelay: `${60 + i * 35}ms` }}>
                      <button
                        ref={isSelected ? selectedButton : undefined}
                        type="button"
                        aria-expanded={isSelected}
                        aria-controls="explore-discover"
                        onClick={() => select(dest)}
                        onMouseEnter={() => setPreview(dest)}
                        onFocus={() => setPreview(dest)}
                        className={`group flex items-baseline gap-3 text-left py-1 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                          isSelected ? "text-foreground" : "text-foreground/45 hover:text-foreground"
                        }`}
                      >
                        <span className="text-[11px] font-mono text-muted-foreground w-6">{String(i + 1).padStart(2, "0")}</span>
                        <span className="heading-display whitespace-nowrap text-[1.7rem] xl:text-[2.2rem] 2xl:text-[2.6rem] leading-[1.1] transition-colors">{dest.label}</span>
                        {isSelected && <span aria-hidden="true" className="self-center w-6 h-px bg-accent" />}
                      </button>
                      {dest.note && (
                        <span className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 border border-border text-muted-foreground whitespace-nowrap">{dest.note}</span>
                      )}
                      {isCurrent && (
                        <span className="text-[9px] font-mono uppercase tracking-wider text-accent whitespace-nowrap">
                          <span aria-hidden="true">● </span>You are here
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>

            {/* AREA 02: DISCOVER */}
            <section
              id="explore-discover"
              aria-labelledby="explore-discover-title"
              className="col-span-4 min-h-0 overflow-y-auto px-8 xl:px-10 py-8 border-r border-border/60"
            >
              <div key={selected.id} className="explore-drill">
                <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-2">{selected.discoverTitle}</p>
                <div className="flex items-baseline justify-between gap-4 mb-6">
                  <h2 id="explore-discover-title" className="heading-display text-foreground text-2xl xl:text-3xl">
                    {selected.label}
                  </h2>
                  <SmartLink
                    href={selected.href}
                    onClick={onNavigate}
                    onFocus={() => setPreview(selected)}
                    onMouseEnter={() => setPreview(selected)}
                    aria-current={selected.match(pathname) ? "page" : undefined}
                    className="shrink-0 inline-flex items-center gap-2 min-h-[44px] text-xs tracking-widest uppercase text-accent hover:text-foreground transition-colors"
                  >
                    Open page <span aria-hidden="true">→</span>
                  </SmartLink>
                </div>
                {selected.note && (
                  <p className="-mt-3 mb-5 text-[10px] font-mono uppercase tracking-wider text-accent">{selected.note}</p>
                )}
                <DiscoverList
                  dest={selected}
                  expanded={expanded}
                  setExpanded={setExpanded}
                  onPreview={setPreview}
                  onNavigate={onNavigate}
                  mobile={false}
                  enhance={enhance}
                />
              </div>
            </section>

            {/* AREA 03: CINEMATIC PREVIEW */}
            <aside aria-label="Preview" className="explore-preview col-span-4 min-h-0 px-8 xl:px-12 py-8 flex flex-col">
              <CinematicPreview node={preview} enhance={enhance} onNavigate={onNavigate} context={selected.label} />
            </aside>
          </div>
        ) : (
          /* MOBILE: vertical accordion with drill-down */
          <nav aria-label="Destinations" className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 md:px-16 pt-4 pb-10">
            <ol className="border-t border-border">
              {SITE_NAVIGATION.map((dest, i) => {
                const isOpen = mobileOpenId === dest.id;
                const isCurrent = dest.match(pathname);
                const panelId = `explore-m-${dest.id}`;
                return (
                  <li key={dest.id} className="explore-item border-b border-border" style={{ animationDelay: `${40 + i * 30}ms` }}>
                    <div className="flex items-stretch">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => {
                          setMobileOpenId(isOpen ? null : dest.id);
                          setExpanded(null);
                        }}
                        className="flex-1 flex items-center gap-4 py-4 min-h-[60px] text-left focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-accent"
                      >
                        <span className="text-[11px] font-mono text-muted-foreground w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                        <span className="flex flex-col items-start gap-1.5 min-w-0">
                          <span className={`heading-display text-[1.75rem] leading-none whitespace-nowrap ${isCurrent ? "text-accent" : "text-foreground"}`}>{dest.label}</span>
                          {dest.note && (
                            <span className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground">{dest.note}</span>
                          )}
                        </span>
                        <span className="ml-auto pr-1 text-foreground/70">
                          <PlusMinus open={isOpen} />
                        </span>
                      </button>
                      <SmartLink
                        href={dest.href}
                        onClick={onNavigate}
                        aria-current={isCurrent ? "page" : undefined}
                        className="shrink-0 flex items-center justify-center min-w-[52px] border-l border-border text-accent focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-accent"
                      >
                        <span aria-hidden="true">→</span>
                        <span className="sr-only">Go to {dest.label}</span>
                      </SmartLink>
                    </div>
                    {isOpen && (
                      <div id={panelId} className="explore-drill pb-6">
                        {isCurrent && <p className="text-[10px] font-mono uppercase tracking-wider text-accent mb-3">● You are here</p>}
                        <DiscoverList
                          dest={dest}
                          expanded={expanded}
                          setExpanded={setExpanded}
                          onPreview={() => undefined}
                          onNavigate={onNavigate}
                          mobile
                          enhance={false}
                        />
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
            <a href="mailto:laurent@ahebrides.co.uk" className="inline-flex items-center min-h-[44px] mt-8 text-muted-foreground text-sm hover:text-foreground">
              laurent@ahebrides.co.uk
            </a>
          </nav>
        )}
      </Dialog.Content>
    </Dialog.Portal>
  );
};

export default ExploreOverlay;
