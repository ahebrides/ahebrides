import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { NAV_ITEMS, type NavItem } from "@/data/navigation";

/**
 * Global navigation.
 *
 * - Fixed, compact header that stays available on long pages.
 * - "overlay" variant (homepage) sits transparently on the hero photography
 *   with a soft top gradient for legibility, and turns solid once scrolled.
 *   Its small wordmark stays hidden while the large hero heading is on screen
 *   and fades in once the visitor scrolls past the hero (no layout shift: the
 *   space is always reserved).
 * - Below 1024px the links move into a full-screen menu (Radix Dialog: focus
 *   trap, Escape to close, focus returned to the Menu button, scroll locked
 *   and restored).
 * - All destinations are plain links in the prerendered HTML; the footer
 *   repeats them for visitors without JavaScript.
 */

interface SiteNavProps {
  variant?: "bar" | "overlay";
}

const isCurrent = (item: NavItem, pathname: string, activeSection: string | null) => {
  if (item.section) return pathname === "/" && activeSection === item.section;
  if (item.to === "/") return pathname === "/" && !activeSection;
  return pathname === item.to || pathname.startsWith(`${item.to}/`);
};

/** Tracks which homepage section (work, services, contact) is in the middle of the viewport. */
const useActiveHomeSection = (enabled: boolean) => {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === "undefined") return;
    const ids = NAV_ITEMS.flatMap((i) => (i.section ? [i.section] : []));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        setActive(ids.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);
  return active;
};

const SiteNav = ({ variant = "bar" }: SiteNavProps) => {
  const { pathname, hash } = useLocation();
  const overlay = variant === "overlay";
  const [scrolled, setScrolled] = useState(false);
  // Server render: the homepage wordmark starts hidden, as the hero heading is in view.
  const [pastHero, setPastHero] = useState(!overlay);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveHomeSection(pathname === "/");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!overlay) return;
    const hero = document.querySelector("[data-hero]");
    if (!hero || typeof IntersectionObserver === "undefined") {
      setPastHero(true);
      return;
    }
    // Reveal once the hero heading area has scrolled under the header.
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: "-64px 0px 0px 0px",
      threshold: 0,
    });
    const heading = hero.querySelector("h1") ?? hero;
    observer.observe(heading);
    return () => observer.disconnect();
  }, [overlay]);

  // Close the menu whenever the route or hash changes.
  useEffect(() => setMenuOpen(false), [pathname, hash]);

  const solid = !overlay || scrolled;
  const showWordmark = !overlay || pastHero;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-3 focus:text-sm focus:tracking-widest"
      >
        Skip to content
      </a>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color] duration-300 border-b ${
          solid
            ? "bg-background/90 backdrop-blur-md border-border/60"
            : "bg-gradient-to-b from-black/60 via-black/25 to-transparent border-transparent"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <nav aria-label="Main navigation" className="h-16 px-6 md:px-16 flex items-center justify-between gap-6">
          <Link
            to="/"
            aria-hidden={showWordmark ? undefined : true}
            tabIndex={showWordmark ? undefined : -1}
            className={`heading-display text-foreground text-lg tracking-tight hover:text-foreground/80 transition-[opacity,visibility] duration-500 motion-reduce:transition-none ${
              showWordmark ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
          >
            A. HEBRIDES.<span className="sr-only"> Home</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-7 xl:gap-9">
            {NAV_ITEMS.map((item) => {
              const current = isCurrent(item, pathname, activeSection);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={current ? (item.section ? "location" : "page") : undefined}
                    className={`relative py-2 text-[13px] font-medium tracking-[0.16em] uppercase transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-px after:bg-accent after:transition-transform after:origin-left ${
                      current
                        ? "text-foreground after:scale-x-100"
                        : "text-foreground/75 hover:text-foreground after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger
              className="lg:hidden inline-flex items-center gap-3 h-11 -mr-2 px-2 text-[13px] font-medium tracking-[0.2em] uppercase text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
              aria-label="Open menu"
            >
              Menu
              <span aria-hidden="true" className="flex flex-col gap-[5px] w-5">
                <span className="h-px bg-current" />
                <span className="h-px bg-current" />
              </span>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
              <Dialog.Content
                className="fixed inset-0 z-50 flex flex-col overflow-y-auto data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none focus:outline-none"
                style={{
                  paddingTop: "env(safe-area-inset-top)",
                  paddingBottom: "env(safe-area-inset-bottom)",
                  paddingLeft: "env(safe-area-inset-left)",
                  paddingRight: "env(safe-area-inset-right)",
                }}
              >
                <div className="h-16 px-6 md:px-16 flex items-center justify-between shrink-0">
                  <Dialog.Title className="heading-display text-foreground text-lg tracking-tight">A. HEBRIDES.</Dialog.Title>
                  <Dialog.Close className="inline-flex items-center gap-3 h-11 -mr-2 px-2 text-[13px] font-medium tracking-[0.2em] uppercase text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent">
                    Close <span aria-hidden="true" className="text-xl leading-none">×</span>
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
                <nav aria-label="Main navigation" className="flex-1 px-6 md:px-16 pt-6 pb-10">
                  <ol className="border-t border-border">
                    {NAV_ITEMS.map((item, i) => {
                      const current = isCurrent(item, pathname, activeSection);
                      return (
                        <li key={item.to} className="border-b border-border">
                          <Link
                            to={item.to}
                            onClick={() => setMenuOpen(false)}
                            aria-current={current ? (item.section ? "location" : "page") : undefined}
                            className="flex items-baseline gap-5 py-4 min-h-[56px] group focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
                          >
                            <span className="text-xs font-mono text-muted-foreground w-6">{String(i + 1).padStart(2, "0")}</span>
                            <span
                              className={`heading-display text-3xl sm:text-4xl leading-none transition-colors ${
                                current ? "text-accent" : "text-foreground group-hover:text-accent"
                              }`}
                            >
                              {item.label}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                  <a
                    href="mailto:laurent@ahebrides.co.uk"
                    className="inline-block mt-10 text-muted-foreground text-sm hover:text-foreground transition-colors"
                  >
                    laurent@ahebrides.co.uk
                  </a>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </nav>
      </header>
      {/* Reserve the header's height on pages where content starts below it. */}
      {!overlay && <div aria-hidden="true" className="h-16" style={{ marginTop: "env(safe-area-inset-top)" }} />}
    </>
  );
};

export default SiteNav;
