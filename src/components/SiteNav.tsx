import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import ExploreOverlay from "@/components/nav/ExploreOverlay";
import MenuIcon from "@/components/nav/MenuIcon";

/**
 * Global header.
 *
 * - Minimal and fixed on every page: wordmark, two quick links on desktop
 *   (Portfolio, Start a project) and a clearly labelled MENU control that
 *   opens EXPLORE THE STUDIO. (src/components/nav/ExploreOverlay.tsx).
 * - "overlay" variant (homepage) sits on the hero photography with a soft
 *   top gradient and turns solid once scrolled. Its wordmark stays hidden
 *   while the hero heading is on screen and fades in once it has scrolled
 *   past (no layout shift: the space is always reserved).
 * - Without JavaScript the quick links still work and the footer carries
 *   every destination.
 */

interface SiteNavProps {
  variant?: "bar" | "overlay";
}

const SiteNav = ({ variant = "bar" }: SiteNavProps) => {
  const { pathname, hash } = useLocation();
  const overlay = variant === "overlay";
  const [scrolled, setScrolled] = useState(false);
  // Server render: the homepage wordmark starts hidden, as the hero heading is in view.
  const [pastHero, setPastHero] = useState(!overlay);
  const [menuOpen, setMenuOpen] = useState(false);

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

  // Close on any route or hash change (including browser back and forward).
  useEffect(() => {
    document.getElementById("root")?.removeAttribute("inert");
    setMenuOpen(false);
  }, [pathname, hash]);

  const onOpenChange = (open: boolean) => {
    // Release the page before Radix returns focus to the MENU button.
    if (!open) document.getElementById("root")?.removeAttribute("inert");
    setMenuOpen(open);
  };

  const solid = !overlay || scrolled;
  const showWordmark = !overlay || pastHero;
  const quickLink =
    "hidden lg:inline-flex items-center h-11 text-[13px] font-medium tracking-[0.16em] uppercase transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent";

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

          <div className="flex items-center gap-8">
            <Link
              to="/portfolio"
              aria-current={pathname === "/portfolio" ? "page" : undefined}
              className={`${quickLink} ${pathname === "/portfolio" ? "text-accent" : "text-foreground hover:text-accent"}`}
            >
              Portfolio
            </Link>
            <Link
              to={{ pathname: "/", hash: "contact" }}
              className={`${quickLink} px-4 border border-foreground/50 text-foreground hover:border-foreground hover:bg-foreground hover:text-background`}
            >
              Start a project
            </Link>
            <Dialog.Root open={menuOpen} onOpenChange={onOpenChange}>
              <Dialog.Trigger
                className="menu-trigger inline-flex items-center gap-3 h-11 -mr-2 px-2 text-[13px] font-medium tracking-[0.2em] uppercase text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
                aria-label="Menu: explore the studio"
              >
                Menu <MenuIcon />
              </Dialog.Trigger>
              <ExploreOverlay open={menuOpen} onOpenChange={onOpenChange} />
            </Dialog.Root>
          </div>
        </nav>
      </header>
      {/* Reserve the header's height on pages where content starts below it. */}
      {!overlay && <div aria-hidden="true" className="h-16" style={{ marginTop: "env(safe-area-inset-top)" }} />}
    </>
  );
};

export default SiteNav;
