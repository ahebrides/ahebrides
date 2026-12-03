/**
 * Site navigation registry: the single map of every public page and its
 * meaningful sections, used by the EXPLORE THE STUDIO. overlay, the header
 * and the footer.
 *
 * Portfolio projects, chapters, statuses and images are derived from
 * src/data/portfolio.ts; films from src/data/motion.ts. Every href is a real
 * route or a real anchor that exists in the prerendered page (tested in
 * src/test/immersiveNavigation.test.ts).
 */

import { PUBLISHED_PROJECTS, STATUS_LABEL, enquiryHref, type EnquiryInterest, type PortfolioImage, type PortfolioProject } from "./portfolio";
import { MOTION_CATEGORY_LABEL, MOTION_FILMS, MOTION_SERIES, formatFilmDate } from "./motion";
import { SERVICES } from "./services";
import storefrontDesktop from "@/assets/services/storefront-product-desktop.jpg";
import storefrontDesktopSm from "@/assets/services/storefront-product-desktop-sm.jpg";
import founderImg from "@/assets/founder.jpg";
import luskentyreImg from "@/assets/luskentyre.jpeg";
import atsCastle from "@/assets/ats-castle.jpg";
import atsHero from "@/assets/ats-hero.jpg";
import atsRack from "@/assets/ats-rack.jpg";
import osakaBaroque from "@/assets/artteeshow-2.jpg";
import dtdHero from "@/assets/dtd/hero-poster.jpg";

export interface NavImage {
  src: string;
  /** Smaller rendition, used only when it still covers the displayed size. */
  srcSmall?: string;
  /** Pixel widths of `src` and `srcSmall`, when known. */
  width?: number;
  smallWidth?: number;
  alt: string;
  /** CSS object-position for cropped previews. */
  focus?: string;
}

export interface NavNode {
  /** Stable identifier, unique within the registry. */
  id: string;
  label: string;
  /** Real route or route + anchor. */
  href: string;
  number?: string;
  /** Short status line: production status, "Coming soon", "In construction". */
  note?: string;
  description?: string;
  image?: NavImage;
  /** Keep the label's own casing (e.g. "NPCs.") inside uppercase styles. */
  asWritten?: boolean;
  /** Secondary action, e.g. an enquiry link for a service. */
  action?: { label: string; href: string };
  children?: NavNode[];
}

export interface NavDestination extends NavNode {
  /** Paths that count as "current" for this destination. */
  match: (pathname: string) => boolean;
  /** Heading for the Discover column. */
  discoverTitle: string;
}

const fromPortfolio = (img?: PortfolioImage): NavImage | undefined =>
  img ? { src: img.src, srcSmall: img.srcSmall, width: img.width, smallWidth: img.smallWidth, alt: img.alt, focus: img.focus } : undefined;

/** First sentence, ignoring full stops that belong to names such as ARTTEESHOW. or A.HEBRIDES. */
const firstSentence = (text: string) => {
  const re = /[.!?](\s|$)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const before = text.slice(0, m.index + 1);
    const word = before.split(/\s+/).pop() ?? "";
    if (/^[A-Z][A-Z.\u00C0-\u024F]+$/.test(word) && word.length > 2) continue;
    return before.trim();
  }
  return text.trim();
};

const hasLower = (s: string) => /[a-z]/.test(s);

/* ------------------------------------------------------------------ */
/* Portfolio (derived)                                                 */
/* ------------------------------------------------------------------ */

const projectChapters = (project: PortfolioProject): NavNode[] | undefined => {
  if (!project.chapters?.length) return undefined;
  return [
    {
      id: `${project.slug}-project`,
      label: "Project overview",
      href: `/portfolio#${project.slug}`,
      description: firstSentence(project.intro),
      image: fromPortfolio(project.heroImage),
    },
    ...project.chapters.map((chapter) => {
      const film = chapter.composition === "film" ? chapter.film ?? project.featuredFilm : undefined;
      return {
        id: `${project.slug}-${chapter.id}`,
        number: chapter.number,
        label: chapter.title.replace(/\.$/, ""),
        href: `/portfolio#${project.slug}-${chapter.id}`,
        description: chapter.body?.[0] ? firstSentence(chapter.body[0]) : undefined,
        image: fromPortfolio(chapter.media?.[0]) ?? (film ? fromPortfolio(film.poster) : undefined) ?? fromPortfolio(project.heroImage),
      };
    }),
  ];
};

export const PORTFOLIO_NAV: NavNode[] = PUBLISHED_PROJECTS.map((project) => ({
  id: project.slug,
  number: project.number,
  label: project.title,
  href: `/portfolio#${project.slug}`,
  note: project.status === "released" ? project.classification ?? undefined : STATUS_LABEL[project.status],
  description: project.tagline ? `${project.tagline} ${firstSentence(project.intro)}` : firstSentence(project.intro),
  image: fromPortfolio(project.heroImage),
  asWritten: hasLower(project.title),
  children: projectChapters(project),
}));

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT_CHAPTERS: NavNode[] = [
  { id: "before-the-studio", number: "01", label: "Before the Studio", description: "Twenty-five years on the other side of the counter.", image: { src: founderImg, alt: "Laurent B., founder of A.HEBRIDES." } },
  { id: "making-things", number: "02", label: "A History of Making Things", description: "Curiosity came before the technology.", image: { src: founderImg, alt: "Laurent B., founder of A.HEBRIDES." } },
  { id: "artteeshow", number: "03", label: "ARTTEESHOW.", description: "Art you can wear: an independent label built on artist collaborations.", image: { src: atsCastle, alt: "Olive Heavy Duty tee under a leather jacket in front of a Scottish castle" } },
  { id: "the-studio", number: "04", label: "The Birth of A.HEBRIDES.", description: "From creative experiments to practical solutions.", image: { src: osakaBaroque, alt: "Burgundy Ōsaka Six tee photographed in an ornate interior" } },
  { id: "original-projects", number: "05", label: "Beyond Advertising", description: "Stories worth telling: THE COUNTER. and NPCs.", image: fromPortfolio(PUBLISHED_PROJECTS.find((p) => p.slug === "the-counter")?.heroImage) },
  { id: "outer-hebrides", number: "06", label: "The Outer Hebrides", description: "Based here. Working everywhere.", image: { src: luskentyreImg, alt: "Luskentyre Beach, Outer Hebrides" } },
  { id: "work-with-me", number: "07", label: "Work With Me", description: "Let's build something.", image: { src: founderImg, alt: "Laurent B., founder of A.HEBRIDES." } },
].map((c) => ({ ...c, id: `about-${c.id}`, href: `/about#${c.id}` }));

const caseStudy = (
  slug: string,
  label: string,
  number: string,
  description: string,
  image: NavImage,
  chapters: { id: string; label: string }[]
): NavNode => ({
  id: `case-study-${slug}`,
  number,
  label,
  href: `/case-study/${slug}`,
  description,
  image,
  children: chapters.map((c, i) => ({
    id: `${slug}-${c.id}`,
    number: String(i + 1).padStart(2, "0"),
    label: c.label,
    href: `/case-study/${slug}#${c.id}`,
    image,
  })),
});

export const CASE_STUDY_001_CHAPTERS = [
  { id: "the-brand", label: "The Brand" },
  { id: "manifesto", label: "Creative Manifesto" },
  { id: "the-work", label: "The Work" },
  { id: "the-experience", label: "The Experience" },
  { id: "beyond-clothing", label: "Beyond Clothing" },
  { id: "the-proof", label: "The Proof" },
  { id: "for-you", label: "What This Means for You" },
  { id: "lets-build", label: "Let's Build Something" },
];

export const CASE_STUDY_002_CHAPTERS = [
  { id: "a-phrase", label: "A Phrase, Not a Slogan" },
  { id: "living-experience", label: "A Living Experience" },
  { id: "three-builds", label: "Three AI Builds" },
  { id: "production-build", label: "Merged Shopify Build" },
  { id: "four-passes", label: "Four Measured Passes" },
  { id: "documentary", label: "Community Documentary" },
  { id: "deliverables", label: "Measured Deliverables" },
  { id: "what-it-demonstrates", label: "What This Demonstrates" },
  { id: "lets-build", label: "Let's Build Something" },
];

const CASE_STUDIES_NAV: NavNode[] = [
  caseStudy(
    "artteeshow",
    "ARTTEESHOW.",
    "001",
    "An independent artist-led streetwear brand: identity, cinematic campaigns and a complete Shopify store.",
    {
      src: storefrontDesktop,
      srcSmall: storefrontDesktopSm,
      width: 1440,
      smallWidth: 800,
      alt: "The live ARTTEESHOW. Shopify store: AILLEURS. product page",
      focus: "0% 0%",
    },
    CASE_STUDY_001_CHAPTERS
  ),
  caseStudy(
    "de-tha-dol",
    "Dè Tha Dol?",
    "002",
    "From a T-shirt to a conversation: a Gaelic phrase turned into a community campaign.",
    { src: dtdHero, alt: "Dè Tha Dol? campaign key visual" },
    CASE_STUDY_002_CHAPTERS
  ),
];


const MOTION_NAV: NavNode[] = [
  ...MOTION_FILMS.filter((f) => !f.series && f.poster)
    .sort((a, b) => (b.uploadDate ?? "").localeCompare(a.uploadDate ?? ""))
    .map((film) => ({
      id: `motion-${film.id}`,
      label: film.title,
      href: `/motion#${film.id}`,
      note: MOTION_CATEGORY_LABEL[film.category],
      description: film.description,
      image: film.poster
        ? { src: film.poster.src, srcSmall: film.poster.srcSmall, width: film.poster.width, smallWidth: film.poster.smallWidth, alt: film.poster.alt }
        : undefined,
    })),
  ...MOTION_SERIES.map((series) => {
    const films = MOTION_FILMS.filter((f) => f.series === series.id).sort((a, b) =>
      (a.uploadDate ?? "").localeCompare(b.uploadDate ?? "")
    );
    const keyVisual = { src: series.keyVisual.src, alt: series.keyVisual.alt };
    return {
      id: `motion-${series.id}`,
      label: series.title.replace(/\.$/, ""),
      href: `/motion#${series.id}`,
      note: `Campaign series · ${films.length} reels`,
      description: series.description,
      image: keyVisual,
      asWritten: true,
      children: films.map((film, i) => ({
        id: `motion-${film.id}`,
        number: String(i + 1).padStart(2, "0"),
        label: film.title,
        href: `/motion#${film.id}`,
        description: [film.description, formatFilmDate(film.uploadDate)].filter(Boolean).join(" "),
        image: keyVisual,
      })),
    };
  }),
];

const ailleursFilm = MOTION_FILMS[0];

/* ------------------------------------------------------------------ */
/* Destinations                                                        */
/* ------------------------------------------------------------------ */

export const SITE_NAVIGATION: NavDestination[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    match: (p) => p === "/",
    discoverTitle: "On the homepage",
    description: "An independent creative studio in the Outer Hebrides. Technology is the medium. Believability is the craft.",
    image: { src: luskentyreImg, alt: "Luskentyre Beach, Outer Hebrides" },
    children: [
      { id: "home-contradiction", label: "The Contradiction", href: "/#contradiction", description: "The old way, and the A.HEBRIDES. way." },
      { id: "home-services", label: "Services", href: "/#services", description: "Film, brand, digital and AI, shown through real work." },
      { id: "home-selected-work", label: "Selected Work", href: "/#selected-work", description: "AILLEURS., THE COUNTER. and NPCs.", image: fromPortfolio(PUBLISHED_PROJECTS[0]?.heroImage) },
      { id: "home-work", label: "The Work", href: "/#work", description: "Two published case studies.", image: { src: atsHero, alt: "ARTTEESHOW. Heavy Duty campaign" } },
      { id: "home-studio", label: "The Studio", href: "/#studio", description: "Laurent B., founder and creative director.", image: { src: founderImg, alt: "Laurent B., founder of A.HEBRIDES." } },
      { id: "home-contact", label: "Contact", href: "/#contact", description: "Start a project." },
    ],
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    match: (p) => p === "/about",
    discoverTitle: "Chapters",
    description: "A different kind of creative journey: from twenty-five years in hospitality to an independent creative studio.",
    image: { src: founderImg, alt: "Laurent B., founder of A.HEBRIDES." },
    children: ABOUT_CHAPTERS,
  },
  {
    id: "portfolio",
    label: "Portfolio",
    href: "/portfolio",
    match: (p) => p === "/portfolio",
    discoverTitle: "Selected works",
    description: "Ideas made visible. Films, campaigns, editorial imagery and original productions.",
    image: fromPortfolio(PUBLISHED_PROJECTS[0]?.heroImage),
    children: PORTFOLIO_NAV,
  },
  {
    id: "motion",
    label: "Motion",
    href: "/motion",
    note: "In construction",
    match: (p) => p === "/motion",
    discoverTitle: "Screening archive",
    description: "Stories in motion. The archive is in construction: more films and production material will be added.",
    image: ailleursFilm ? { src: ailleursFilm.poster.src, srcSmall: ailleursFilm.poster.srcSmall, alt: ailleursFilm.poster.alt } : undefined,
    children: MOTION_NAV,
  },
  {
    id: "case-studies",
    label: "Case Studies",
    href: "/#work",
    match: (p) => p.startsWith("/case-study/"),
    discoverTitle: "Case studies",
    description: "How the work is made: process, decisions and results.",
    image: { src: atsHero, alt: "ARTTEESHOW. Heavy Duty campaign" },
    children: CASE_STUDIES_NAV,
  },
  {
    id: "services",
    label: "Services",
    href: "/services",
    match: (p) => p === "/services",
    discoverTitle: "Disciplines",
    description: "Film, brand, digital and AI: four disciplines, shown through real work.",
    image: (() => {
      const v = SERVICES[0].visual;
      return { src: v.src, srcSmall: v.srcSmall, width: v.width, smallWidth: v.smallWidth, alt: v.alt, focus: v.focus };
    })(),
    children: SERVICES.map((s) => ({
      id: `services-${s.id}`,
      number: s.number,
      label: s.title,
      href: `/services#${s.id}`,
      description: s.proposition,
      image: { src: s.visual.src, srcSmall: s.visual.srcSmall, width: s.visual.width, smallWidth: s.visual.smallWidth, alt: s.visual.alt, focus: s.visual.focus },
      action: { label: "Enquire", href: enquiryHref(s.interest) },
    })),
  },
  {
    id: "the-index",
    label: "The Index",
    href: "/the-index",
    note: "Creative archive",
    match: (p) => p === "/the-index",
    discoverTitle: "Explore the archive",
    description: "Everything starts somewhere. Everything connects. Films, artworks, campaigns, characters and places, and the connections between them.",
    image: fromPortfolio(PUBLISHED_PROJECTS.find((p) => p.slug === "erased")?.heroImage),
    children: [
      { id: "the-index-explore", label: "Explore", href: "/the-index?view=explore", description: "The archive as a map: choose a project to open its connections." },
      { id: "the-index-browse", label: "Browse", href: "/the-index?view=browse", description: "Search and filter every entry by type and project." },
      {
        id: "the-index-erased",
        label: "ERASED, connected",
        href: "/the-index?view=explore&item=erased",
        description: "From Kazu's collage to the cast, the locations and the film.",
        image: fromPortfolio(PUBLISHED_PROJECTS.find((p) => p.slug === "erased")?.heroImage),
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    href: "/#contact",
    match: () => false,
    discoverTitle: "Get in touch",
    description: "Whether you're launching a product, developing a film or exploring AI, I'd like to hear what you have in mind.",
    image: { src: founderImg, alt: "Laurent B., founder of A.HEBRIDES." },
    children: [
      { id: "contact-start", label: "Start a project", href: "/#contact", description: "The enquiry form on the homepage." },
      { id: "contact-email", label: "laurent@ahebrides.co.uk", href: "mailto:laurent@ahebrides.co.uk", description: "Email directly." },
    ],
  },
];

/** Every node in the registry, flattened (for tests and lookups). */
export const allNavNodes = (nodes: NavNode[] = SITE_NAVIGATION): NavNode[] =>
  nodes.flatMap((n) => [n, ...allNavNodes(n.children ?? [])]);
