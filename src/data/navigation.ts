/**
 * Shared navigation model. The header (desktop and mobile menu) and the footer
 * read from this list so the destinations never drift apart.
 */

export interface NavItem {
  label: string;
  to: string;
  /** Homepage section id for hash links, used to highlight the active section. */
  section?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Motion", to: "/motion" },
  { label: "Case Studies", to: "/#work", section: "work" },
  { label: "Services", to: "/#services", section: "services" },
  { label: "Contact", to: "/#contact", section: "contact" },
];

/** Extra footer destinations that are not in the main navigation. */
export const FOOTER_EXTRA_ITEMS: NavItem[] = [
  { label: "Case Study 001: ARTTEESHOW.", to: "/case-study/artteeshow" },
  { label: "Case Study 002: Dè Tha Dol?", to: "/case-study/de-tha-dol" },
];
