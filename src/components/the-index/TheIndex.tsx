import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";
import * as Popover from "@radix-ui/react-popover";
import * as Dialog from "@radix-ui/react-dialog";
import IndexOrb from "./IndexOrb";

/**
 * THE INDEX.: chapter navigation for long pages.
 *
 * Real anchors do the navigating (/portfolio#erased); the Three.js orb only
 * illustrates position. The controls render after hydration, because the
 * prerendered page already carries a plain anchor index for visitors without
 * JavaScript. Passive scrolling never touches the URL or the history; only
 * deliberate choices (an item, previous, next) create a history entry.
 *
 * Desktop: a compact control docked inside an existing sticky bar (or its
 * own slim bar), with an expandable index. Mobile: a small pill above the
 * bottom edge that opens a bottom sheet; it steps aside whenever the footer
 * or an element marked `data-index-avoid` (enquiry forms, final calls to
 * action) is on screen.
 */

export interface IndexItem {
  id: string;
  number: string;
  label: string;
  /** Keep the label's own casing (e.g. "NPCs.") where labels are set in capitals. */
  asWritten?: boolean;
  /** Small status note, e.g. "In development". */
  note?: string;
}

interface TheIndexProps {
  items: IndexItem[];
  /** Name of the page, read out with the control ("Portfolio index"). */
  title: string;
  /** Called before navigating, e.g. to reset a filter that hides the target. */
  onSelect?: (id: string) => void;
  /** "embedded": desktop control placed by the page; "bar": its own sticky bar. */
  variant?: "embedded" | "bar";
}

const ACTIVE_LINE = 0.35;

const useIndexPosition = (items: IndexItem[]) => {
  const [pos, setPos] = useState({ active: -1, chapterProgress: 0, pageProgress: 0 });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * ACTIVE_LINE;
      let active = -1;
      let chapterProgress = 0;
      items.forEach((item, i) => {
        const el = document.getElementById(item.id);
        if (!el || el.getClientRects().length === 0) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= line) {
          active = i;
          chapterProgress = Math.min(1, Math.max(0, (line - rect.top) / Math.max(1, rect.height)));
        }
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pageProgress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      // Round so tiny scroll steps don't re-render React or the orb.
      const next = {
        active,
        chapterProgress: Math.round(chapterProgress * 50) / 50,
        pageProgress: Math.round(pageProgress * 100) / 100,
      };
      setPos((prev) =>
        prev.active === next.active &&
        prev.chapterProgress === next.chapterProgress &&
        prev.pageProgress === next.pageProgress
          ? prev
          : next
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : undefined;
    ro?.observe(document.body);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return pos;
};

/** True while the footer or any [data-index-avoid] element is on screen. */
const useAvoidZones = () => {
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const targets = Array.from(document.querySelectorAll("footer, [data-index-avoid]"));
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setBlocked(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return blocked;
};

const useMediaQuery = (query: string) => {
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

const pad = (n: number) => String(n).padStart(2, "0");

const ItemList = ({
  items,
  active,
  onPick,
}: {
  items: IndexItem[];
  active: number;
  onPick: (id: string) => void;
}) => (
  <ol className="border-t border-border">
    {items.map((item, i) => (
      <li key={item.id} className="border-b border-border">
        <Link
          to={{ hash: item.id }}
          onClick={(e) => {
            e.preventDefault();
            onPick(item.id);
          }}
          aria-current={i === active ? "location" : undefined}
          className={`flex items-baseline gap-4 py-3 min-h-[48px] px-1 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent ${
            i === active ? "text-accent" : "text-foreground hover:text-accent"
          }`}
        >
          <span className="text-xs font-mono text-muted-foreground w-6 shrink-0">{item.number}</span>
          <span className="flex-1 font-medium tracking-tight">{item.label}</span>
          {item.note && (
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{item.note}</span>
          )}
        </Link>
      </li>
    ))}
  </ol>
);

const TheIndex = ({ items, title, onSelect, variant = "embedded" }: TheIndexProps) => {
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  const [mounted, setMounted] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const { active, chapterProgress, pageProgress } = useIndexPosition(items);
  const avoid = useAvoidZones();
  const desktop = useMediaQuery("(min-width: 768px)");

  useEffect(() => setMounted(true), []);

  const goTo = useCallback(
    (id: string) => {
      onSelect?.(id);
      setPanelOpen(false);
      setSheetOpen(false);
      navigate({ hash: id });
    },
    [navigate, onSelect]
  );

  const toTop = () => {
    setPanelOpen(false);
    setSheetOpen(false);
    if (hash) navigate(pathname, { replace: true });
    else window.scrollTo(0, 0);
  };

  const current = active >= 0 ? items[active] : undefined;
  const prev = active > 0 ? items[active - 1] : undefined;
  const next = active < items.length - 1 ? items[active + 1] : undefined;
  const counter = `${current ? current.number : "00"} / ${pad(items.length)}`;

  if (!mounted) {
    // Keep the bar's height reserved so the layout doesn't shift after hydration.
    return variant === "bar" ? <div aria-hidden="true" className="hidden md:block h-12" /> : null;
  }

  const stepButton =
    "inline-flex items-center justify-center w-9 h-9 border border-border text-foreground/80 hover:text-foreground hover:border-foreground/60 transition-colors disabled:opacity-30 disabled:pointer-events-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent";

  const desktopControl = (
    <nav aria-label={`${title} index`} className="hidden md:flex items-center gap-3 shrink-0">
      {desktop && (
        <IndexOrb size={36} count={items.length} active={active} chapterProgress={chapterProgress} pageProgress={pageProgress} />
      )}
      <p className="min-w-0 flex items-baseline gap-3 text-xs" aria-live="polite">
        <span className="font-mono text-muted-foreground shrink-0">{counter}</span>
        <span className={`hidden ${variant === "bar" ? "lg:block" : "2xl:block"} truncate text-foreground font-medium tracking-[0.12em] max-w-[11rem] ${current?.asWritten ? "" : "uppercase"}`}>
          {current ? current.label : "Contents"}
        </span>
      </p>
      <div className="flex items-center gap-1 shrink-0">
        <button type="button" className={stepButton} disabled={!prev} onClick={() => prev && goTo(prev.id)} aria-label={prev ? `Previous: ${prev.label}` : "Previous"}>
          <span aria-hidden="true">‹</span>
        </button>
        <button type="button" className={stepButton} disabled={!next} onClick={() => next && goTo(next.id)} aria-label={next ? `Next: ${next.label}` : "Next"}>
          <span aria-hidden="true">›</span>
        </button>
        <Popover.Root open={panelOpen} onOpenChange={setPanelOpen}>
          <Popover.Trigger className="ml-1 h-9 px-3 border border-border text-[11px] font-mono uppercase tracking-wider text-foreground/80 hover:text-foreground hover:border-foreground/60 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent">
            Index
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              align="end"
              sideOffset={10}
              collisionPadding={16}
              className="z-50 w-[22rem] max-h-[70vh] overflow-y-auto bg-background border border-border p-5 shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none"
            >
              <div className="flex items-center gap-4 mb-5">
                <IndexOrb size={88} count={items.length} active={active} chapterProgress={chapterProgress} pageProgress={pageProgress} />
                <div>
                  <p className="heading-display text-foreground text-lg leading-none">The Index.</p>
                  <p className="text-xs font-mono text-muted-foreground mt-2">
                    {title} · {Math.round(pageProgress * 100)}% read
                  </p>
                </div>
              </div>
              <ItemList items={items} active={active} onPick={goTo} />
              <button
                type="button"
                onClick={toTop}
                className="mt-4 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
              >
                ↑ Back to the beginning
              </button>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </nav>
  );

  const progressRule = (
    <span aria-hidden="true" className="absolute left-0 bottom-0 h-px bg-accent/70 origin-left" style={{ width: `${pageProgress * 100}%` }} />
  );

  const pillHidden = avoid || active < 0;

  return (
    <>
      {variant === "bar" ? (
        <div className="hidden md:block sticky top-16 z-30 h-12 bg-background/90 backdrop-blur-md border-b border-border/60">
          <div className="relative h-full px-6 md:px-16 flex items-center justify-between gap-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-muted-foreground">{title}</span>
            {desktopControl}
            {progressRule}
          </div>
        </div>
      ) : (
        desktopControl
      )}

      {/* Mobile pill + bottom sheet, portalled to <body> so that a sticky
          parent with backdrop-filter can't become its containing block. */}
      {createPortal(
      <Dialog.Root open={sheetOpen} onOpenChange={setSheetOpen}>
        <div
          className={`md:hidden fixed inset-x-0 z-30 flex justify-center pointer-events-none transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
            pillHidden ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
          }`}
          style={{ bottom: "calc(env(safe-area-inset-bottom) + 14px)" }}
          aria-hidden={pillHidden ? true : undefined}
        >
          <Dialog.Trigger
            tabIndex={pillHidden ? -1 : undefined}
            className={`relative overflow-hidden flex items-center gap-3 h-11 pl-4 pr-5 max-w-[calc(100vw-48px)] bg-background/95 backdrop-blur-md border border-border shadow-lg text-xs ${
              pillHidden ? "" : "pointer-events-auto"
            }`}
            aria-label={`${title} index: ${current ? `${current.number} of ${pad(items.length)}, ${current.label}` : "contents"}`}
          >
            <span className="font-mono text-muted-foreground shrink-0">{counter}</span>
            <span aria-hidden="true" className="text-muted-foreground">·</span>
            <span className={`truncate font-medium tracking-[0.12em] text-foreground ${current?.asWritten ? "" : "uppercase"}`}>
              {current ? current.label : "Contents"}
            </span>
            {progressRule}
          </Dialog.Trigger>
        </div>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
          <Dialog.Content
            className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto bg-background border-t border-border px-6 pt-5 data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom motion-reduce:animate-none focus:outline-none"
            style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 20px)" }}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-4">
                {!desktop && sheetOpen && (
                  <IndexOrb size={64} count={items.length} active={active} chapterProgress={chapterProgress} pageProgress={pageProgress} />
                )}
                <div>
                  <Dialog.Title className="heading-display text-foreground text-lg leading-none">The Index.</Dialog.Title>
                  <Dialog.Description className="text-xs font-mono text-muted-foreground mt-2">
                    {title} · {counter}
                  </Dialog.Description>
                </div>
              </div>
              <Dialog.Close className="h-11 px-3 -mr-3 text-[13px] font-medium tracking-[0.2em] uppercase text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent">
                Close <span aria-hidden="true">×</span>
              </Dialog.Close>
            </div>
            <ItemList items={items} active={active} onPick={goTo} />
            <div className="grid grid-cols-3 gap-2 mt-5">
              <button type="button" className="h-12 border border-border text-xs font-mono uppercase tracking-wider disabled:opacity-30" disabled={!prev} onClick={() => prev && goTo(prev.id)}>
                ‹ Prev
              </button>
              <button type="button" className="h-12 border border-border text-xs font-mono uppercase tracking-wider" onClick={toTop}>
                ↑ Top
              </button>
              <button type="button" className="h-12 border border-border text-xs font-mono uppercase tracking-wider disabled:opacity-30" disabled={!next} onClick={() => next && goTo(next.id)}>
                Next ›
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>,
        document.body
      )}
    </>
  );
};

export default TheIndex;
