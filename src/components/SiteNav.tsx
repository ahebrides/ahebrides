import { Link, useLocation } from "react-router-dom";

/**
 * Site navigation, in the same understated style as the case study top bars.
 * Plain links only, so it works in prerendered HTML without JavaScript.
 * On narrow screens the link row scrolls horizontally rather than hiding
 * behind a menu toggle.
 */

const NAV_ITEMS: { label: string; to: string }[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Case Studies", to: "/#work" },
  { label: "Services", to: "/#services" },
  { label: "Contact", to: "/#contact" },
];

interface SiteNavProps {
  /** Overlay variant sits on top of a full-bleed hero image. */
  variant?: "bar" | "overlay";
}

const SiteNav = ({ variant = "bar" }: SiteNavProps) => {
  const { pathname } = useLocation();

  const wrapper =
    variant === "overlay"
      ? "absolute top-0 inset-x-0 z-20 px-6 md:px-16 pt-8"
      : "px-6 md:px-16 pt-8 pb-4 border-b border-border/40";

  return (
    <header className={wrapper}>
      <nav aria-label="Main navigation" className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <Link
          to="/"
          className="heading-display text-foreground text-lg tracking-tight hover:text-foreground/80 transition-colors w-fit"
        >
          A. HEBRIDES.
        </Link>
        <ul className="flex gap-6 overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0 pb-1 md:pb-0 [scrollbar-width:none]">
          {NAV_ITEMS.map((item) => {
            const current = item.to === pathname;
            return (
              <li key={item.to} className="shrink-0">
                <Link
                  to={item.to}
                  aria-current={current ? "page" : undefined}
                  className={`text-xs tracking-[0.25em] uppercase transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                    current ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default SiteNav;
