/**
 * THE INDEX.: the creative archive model.
 *
 * Entities are derived from the existing records wherever they exist
 * (portfolio projects and chapters, the motion catalogue, the ERASED
 * production cards, upcoming projects), so a title, status, image or link is
 * written once. The archive only adds what those records do not hold: the
 * finer-grained entities (an artist, a character, a location) and the
 * labelled relationships between them.
 *
 * Rules: every relationship states a real link documented on this site; no
 * entity claims a release, collaboration or result that has not happened;
 * upcoming and in-development work carries its status everywhere it appears.
 */
import {
  PUBLISHED_PROJECTS,
  STATUS_LABEL,
  UPCOMING_PROJECTS,
  type PortfolioImage,
  type PortfolioProject,
} from "./portfolio";
import { MOTION_FILMS, MOTION_SERIES, formatFilmDate, type PortfolioFilm } from "./motion";
import { erasedMethodCard } from "./erasedMethod";
import { getService } from "./services";
import dtdBuild from "@/assets/dtd/proto-iteration.jpg";

export type ArchiveType =
  | "studio"
  | "project"
  | "film"
  | "artist"
  | "artwork"
  | "collection"
  | "campaign"
  | "artefact"
  | "character"
  | "environment"
  | "case-study"
  | "digital"
  | "upcoming";

export const ARCHIVE_TYPE_LABEL: Record<ArchiveType, string> = {
  studio: "Studio",
  project: "Project",
  film: "Film",
  artist: "Artist",
  artwork: "Original artwork",
  collection: "Collection",
  campaign: "Campaign",
  artefact: "Production artefact",
  character: "Character",
  environment: "Environment",
  "case-study": "Case study",
  digital: "Digital experience",
  upcoming: "Upcoming project",
};

/** Filter order for the Browse view. */
export const ARCHIVE_TYPES: ArchiveType[] = [
  "project",
  "film",
  "artist",
  "artwork",
  "collection",
  "campaign",
  "character",
  "environment",
  "artefact",
  "case-study",
  "digital",
  "upcoming",
];

export interface ArchiveImage {
  src: string;
  srcSmall?: string;
  width?: number;
  smallWidth?: number;
  alt: string;
  /** Native aspect ratio "w/h"; the detail panel always shows the whole image. */
  ratio: string;
  /** object-position for cropped thumbnails. */
  focus?: string;
}

/** Artists are shown as typographic tiles: no portraits are published, and their work has its own entries. */
export interface ArchiveEntity {
  id: string;
  title: string;
  type: ArchiveType;
  /** Secondary classification shown under the type, e.g. "Fashion film / Artist collaboration". */
  kind?: string;
  description: string;
  image?: ArchiveImage;
  /** Public status: Released, In development, In production, Live, Case study, Coming soon... */
  status?: string;
  /** True for work that has not been released (in development, in production, upcoming). */
  unreleased?: boolean;
  /** Primary destination on this site: a route or route + anchor. */
  href?: string;
  hrefLabel?: string;
  /** A verified external destination (film, live store). */
  external?: { label: string; href: string };
  /** Slug of the portfolio project the entity belongs to (project filter). */
  project?: string;
  /** Artist credited for the work, for search. */
  artist?: string;
  /** Verified metadata only. */
  meta?: { label: string; value: string }[];
  /** Keep the title's own casing inside uppercase styles. */
  asWritten?: boolean;
}

/** A labelled link. `label` describes `to` as seen from `from`; `back` the reverse. */
export interface ArchiveRelation {
  from: string;
  to: string;
  label: string;
  back: string;
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const project = (slug: string): PortfolioProject => {
  const p = PUBLISHED_PROJECTS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project: ${slug}`);
  return p;
};

const toImage = (img?: PortfolioImage, focus?: string): ArchiveImage | undefined =>
  img
    ? {
        src: img.src,
        srcSmall: img.srcSmall,
        width: img.width,
        smallWidth: img.smallWidth,
        alt: img.alt,
        ratio: img.ratio,
        focus: focus ?? img.focus,
      }
    : undefined;

/** Media `i` of a project's chapter. */
const chapterImage = (slug: string, chapter: string, i = 0, focus?: string) =>
  toImage(project(slug).chapters?.find((c) => c.id === chapter)?.media?.[i], focus);

const filmImage = (film: PortfolioFilm): ArchiveImage | undefined =>
  film.poster
    ? {
        src: film.poster.src,
        srcSmall: film.poster.srcSmall,
        width: film.poster.width,
        smallWidth: film.poster.smallWidth,
        alt: film.poster.alt,
        ratio: film.poster.ratio,
      }
    : undefined;

const firstSentence = (text: string) => {
  const re = /[.!?](\s|$)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const word = text.slice(0, m.index + 1).split(/\s+/).pop() ?? "";
    if (/^[A-Z][A-Z.À-ɏ]+$/.test(word) && word.length > 2) continue;
    return text.slice(0, m.index + 1).trim();
  }
  return text.trim();
};

const hasLower = (s: string) => /[a-z]/.test(s);

const PROJECT_KIND: Record<string, string> = {
  ailleurs: "Fashion film / Artist collaboration",
  "the-counter": "Original series",
  npcs: "Original mini-series",
  "de-tha-dol": "Community film / Cultural campaign",
  "heavy-duty-remaster": "Collection campaign",
  "osaka-six": "Artist collaboration / Collection",
  erased: "Fashion film / Artist collaboration",
};

/* ------------------------------------------------------------------ */
/* Entities                                                            */
/* ------------------------------------------------------------------ */

const studio: ArchiveEntity = {
  id: "ahebrides",
  title: "A.HEBRIDES.",
  type: "studio",
  kind: "Creative studio, Outer Hebrides",
  description:
    "The studio of Laurent B.: films, campaigns, original series and digital work, made at the meeting point of art, commerce and new technology.",
  href: "/about",
  hrefLabel: "About the studio",
};

const projects: ArchiveEntity[] = PUBLISHED_PROJECTS.map((p) => ({
  id: p.slug,
  title: p.title,
  type: "project",
  kind: PROJECT_KIND[p.slug] ?? p.classification,
  description: firstSentence(p.intro),
  image: toImage(p.heroImage),
  status: STATUS_LABEL[p.status],
  unreleased: p.status !== "released",
  href: `/portfolio#${p.slug}`,
  hrefLabel: "View project",
  project: p.slug,
  artist: p.credits?.find((c) => c.role === "Original artwork")?.name,
  meta: [
    { label: "Project", value: p.number },
    ...(p.context ? [{ label: "Context", value: p.context }] : []),
    ...(p.facts?.filter((f) => f.label === "Released" || f.label === "Edition") ?? []),
  ],
  asWritten: hasLower(p.title),
}));

const upcoming: ArchiveEntity[] = UPCOMING_PROJECTS.map((u) => ({
  id: u.slug,
  title: `${u.title} ${u.subtitle}`,
  type: "upcoming",
  kind: "Collection remaster",
  description: `${u.tagline} ${u.description}`,
  status: "Coming soon",
  unreleased: true,
  href: `/portfolio#${u.slug}`,
  hrefLabel: "View teaser",
  project: u.slug,
}));

const films: ArchiveEntity[] = MOTION_FILMS.filter((f) => !f.series).map((f) => ({
  id: f.id,
  title: f.title,
  type: "film",
  kind: f.category === "commercial" ? "Commercial campaign film" : f.category === "lookbook" ? "Motion lookbook" : f.category === "fashion-film" ? "Fashion film" : "Short film",
  description: f.description,
  image: filmImage(f),
  status: "Released",
  href: `/motion#${f.id}`,
  hrefLabel: "View in Motion",
  external: { label: `Watch on ${f.platform}`, href: f.watchUrl },
  project: f.project ?? (f.id === "its-a-steal" ? "erased" : undefined),
  meta: f.uploadDate ? [{ label: "Released", value: formatFilmDate(f.uploadDate)! }] : undefined,
}));

const series: ArchiveEntity[] = MOTION_SERIES.map((s) => {
  const count = MOTION_FILMS.filter((f) => f.series === s.id).length;
  return {
    id: s.id,
    title: s.title.replace(/\.$/, ""),
    type: "film" as const,
    kind: `Campaign series · ${count} reels`,
    description: s.description,
    image: { ...s.keyVisual },
    status: "Released",
    href: `/motion#${s.id}`,
    hrefLabel: "View the series",
    project: s.project,
    meta: [{ label: "Reels", value: String(count) }],
    asWritten: true,
  };
});

const method = (id: Parameters<typeof erasedMethodCard>[0]) => {
  const c = erasedMethodCard(id);
  return { image: toImage(c), summary: c.summary };
};

/** Finer-grained entities: artists, artworks, characters, places, artefacts. */
const detail: ArchiveEntity[] = [
  // Artists
  {
    id: "miloo",
    title: "Miloo",
    type: "artist",
    kind: "French collage artist (@miloo_inside)",
    description: "The French collage artist whose original artwork, Ailleurs., became the AILLEURS. tee, film and campaign.",
    href: "/portfolio#ailleurs-artwork",
    hrefLabel: "See the original artwork",
    project: "ailleurs",
    artist: "Miloo",
    asWritten: true,
  },
  {
    id: "kazu",
    title: "Kazuhiro Miyagawa",
    type: "artist",
    kind: "Collage artist (Kazu, @cor_aze)",
    description: "The collage artist behind the six ŌSAKA SIX artworks, one of which, ERASED, became a sweatshirt with its own film and campaign.",
    href: "/portfolio#erased-artwork",
    hrefLabel: "See Kazu's artwork",
    external: { label: "@cor_aze on Instagram", href: "https://www.instagram.com/cor_aze/" },
    project: "osaka-six",
    artist: "Kazuhiro Miyagawa",
    asWritten: true,
  },
  // Original artworks
  {
    id: "ailleurs-collage",
    title: "Ailleurs. (original collage)",
    type: "artwork",
    kind: "Cut-paper collage",
    description: "A cut-paper figure with a cloud in place of her head, caught between dream and reality. Reproduced, never redrawn.",
    image: chapterImage("ailleurs", "artwork"),
    href: "/portfolio#ailleurs-artwork",
    project: "ailleurs",
    artist: "Miloo",
    asWritten: true,
  },
  {
    id: "osaka-six-artworks",
    title: "The six ŌSAKA SIX collages",
    type: "artwork",
    kind: "Six collage artworks",
    description: "Six existing collages, each kept intact and translated onto a heavyweight garment.",
    image: toImage(project("osaka-six").images?.[2]),
    href: "/portfolio#osaka-six",
    project: "osaka-six",
    artist: "Kazuhiro Miyagawa",
    asWritten: true,
  },
  {
    id: "erased-collage",
    title: "ERASED (original collage)",
    type: "artwork",
    kind: "Collage · one of the ŌSAKA SIX",
    description: "A 1960s portrait with the eyes brushed out and a serial number stamped on the temple: the subject removed from her own picture.",
    image: method("the-artwork").image,
    href: "/portfolio#erased-artwork",
    project: "erased",
    artist: "Kazuhiro Miyagawa",
  },
  // AILLEURS.
  {
    id: "ailleurs-character",
    title: "The Parisian character",
    type: "character",
    kind: "Recurring character",
    description: "One character carried with the same face, coat and tee across the Métro, an apartment, a kitchen and a café terrace.",
    image: chapterImage("ailleurs", "continuity", 0),
    href: "/portfolio#ailleurs-continuity",
    project: "ailleurs",
  },
  {
    id: "ailleurs-campaign",
    title: "AILLEURS. editorial campaign",
    type: "campaign",
    kind: "Editorial imagery · White and Carmine Red",
    description: "The editorial campaign around the tee: the same character, in both colourways, through a Paris day.",
    image: chapterImage("ailleurs", "campaign", 2),
    status: "Released",
    href: "/portfolio#ailleurs-campaign",
    project: "ailleurs",
  },
  {
    id: "ailleurs-launch",
    title: "AILLEURS. launch experience",
    type: "digital",
    kind: "Shopify landing and product pages",
    description: "The pre-launch countdown and notification page, then the landing and product pages on artteeshow.com.",
    image: toImage(getService("digital-experiences").homeVisuals?.[0]),
    status: "Live",
    href: "/services#digital-experiences",
    hrefLabel: "See Digital Experiences",
    project: "ailleurs",
  },
  // THE COUNTER.
  {
    id: "counter-characters",
    title: "Character studies",
    type: "character",
    kind: "THE COUNTER. · Visual development",
    description: "Early character and costume studies for the series, built from faces that hold their expressions rather than perform them.",
    image: chapterImage("the-counter", "overview", 0),
    status: "In development",
    unreleased: true,
    href: "/portfolio#the-counter-visual-development",
    project: "the-counter",
  },
  {
    id: "counter-environments",
    title: "The restaurant",
    type: "environment",
    kind: "THE COUNTER. · Environments",
    description: "The café, the street outside and the kitchen pass: warm interiors against cold exteriors, real wear on real surfaces.",
    image: chapterImage("the-counter", "themes", 0),
    status: "In development",
    unreleased: true,
    href: "/portfolio#the-counter-themes",
    project: "the-counter",
  },
  {
    id: "counter-title",
    title: "Title treatment",
    type: "artefact",
    kind: "THE COUNTER. · Poster",
    description: "The series poster and title treatment: tall letterforms framing the café at night.",
    image: chapterImage("the-counter", "visual-development", 0, "50% 50%"),
    status: "In development",
    unreleased: true,
    href: "/portfolio#the-counter-visual-development",
    project: "the-counter",
  },
  {
    id: "counter-visual-development",
    title: "Visual development",
    type: "artefact",
    kind: "THE COUNTER. · Production approach",
    description: "Development stills testing whether AI-assisted production can carry restrained, character-led drama.",
    image: chapterImage("the-counter", "approach", 0),
    status: "In development",
    unreleased: true,
    href: "/portfolio#the-counter-approach",
    project: "the-counter",
  },
  // NPCs.
  {
    id: "key-lento",
    title: "Key Lento",
    type: "environment",
    kind: "Fictional coastal community",
    description: "A fictional coastal community in a fictional American state, with consistent geography from the air to the boutique door.",
    image: chapterImage("npcs", "world", 0),
    status: "In production",
    unreleased: true,
    href: "/portfolio#npcs-world",
    project: "npcs",
  },
  {
    id: "npcs-master-plates",
    title: "Environmental master plates",
    type: "artefact",
    kind: "NPCs. · Continuity references",
    description: "The aerial master and the arrival sequence that fix where everything is, so each new scene arrives somewhere that already exists.",
    image: chapterImage("npcs", "arrival", 0),
    status: "In production",
    unreleased: true,
    href: "/portfolio#npcs-arrival",
    project: "npcs",
  },
  {
    id: "npcs-sedan",
    title: "The recurring blue sedan",
    type: "artefact",
    kind: "NPCs. · Recurring vehicle",
    description: "The same car, the same occupants, from the causeway to the kerb outside the boutique.",
    image: chapterImage("npcs", "arrival", 2),
    status: "In production",
    unreleased: true,
    href: "/portfolio#npcs-arrival",
    project: "npcs",
  },
  {
    id: "npcs-boutique",
    title: "The ARTTEESHOW. boutique, Key Lento",
    type: "environment",
    kind: "NPCs. · Fictional location",
    description: "A fictional ARTTEESHOW. store on Key Lento's main street, stocked with real ARTTEESHOW. designs.",
    image: chapterImage("npcs", "arrival", 4),
    status: "In production",
    unreleased: true,
    href: "/portfolio#npcs-arrival",
    project: "npcs",
  },
  {
    id: "npcs-episode-001",
    title: "Episode 001: Grand Theft Apparel",
    type: "film",
    kind: "NPCs. · First episode",
    description: "The first episode, built around the ARTTEESHOW. boutique. In production: it has not been released.",
    image: chapterImage("npcs", "episode", 0),
    status: "In production",
    unreleased: true,
    href: "/portfolio#npcs-episode",
    project: "npcs",
  },
  // DÈ THA DOL?
  {
    id: "de-tha-dol-campaign",
    title: "Gaelic cultural campaign",
    type: "campaign",
    kind: "Dè Tha Dol? · Community campaign",
    description: "A Scottish Gaelic greeting turned into a campaign made with the island voices it belongs to.",
    image: toImage(project("de-tha-dol").images?.[1]),
    status: "Released",
    href: "/portfolio#de-tha-dol",
    project: "de-tha-dol",
  },
  {
    id: "de-tha-dol-tee",
    title: "Dè Tha Dol? remastered tee",
    type: "collection",
    kind: "Apparel · 260GSM remaster",
    description: "The heavyweight tee at the centre of the campaign.",
    image: toImage(project("de-tha-dol").images?.[2]),
    status: "Released",
    href: "/portfolio#de-tha-dol",
    project: "de-tha-dol",
  },
  {
    id: "de-tha-dol-builds",
    title: "Three AI-assisted builds",
    type: "digital",
    kind: "Dè Tha Dol? · Digital development",
    description: "The landing experience, developed through three AI-assisted builds and merged into one Shopify page.",
    image: {
      src: dtdBuild,
      width: 1024,
      alt: "Build Pass 2: merged revision incorporating modular styling with Shopify Liquid",
      ratio: "1024/661",
      focus: "50% 0%",
    },
    status: "Live",
    href: "/case-study/de-tha-dol#three-builds",
    hrefLabel: "Read the builds",
    external: project("de-tha-dol").externalLink,
    project: "de-tha-dol",
  },
  // HEAVY DUTY REMASTER
  {
    id: "heavy-duty-identity",
    title: "Heavy Duty collection identity",
    type: "collection",
    kind: "Eight heavyweight graphic tees",
    description: "Eight tees remastered under one visual language: one campaign world every garment could live inside.",
    image: toImage(project("heavy-duty-remaster").developmentImages?.[0]),
    status: "Released",
    href: "/portfolio#heavy-duty-remaster",
    project: "heavy-duty-remaster",
  },
  {
    id: "heavy-duty-editorial",
    title: "Heavy Duty editorial campaigns",
    type: "campaign",
    kind: "Location, studio and night editorials",
    description: "Street, studio and location editorials holding the same rules across the collection.",
    image: toImage(project("heavy-duty-remaster").images?.[0]),
    status: "Released",
    href: "/portfolio#heavy-duty-remaster",
    project: "heavy-duty-remaster",
  },
  {
    id: "heavy-duty-product",
    title: "Product imagery and packaging",
    type: "artefact",
    kind: "Heavy Duty · Product",
    description: "Packaging, hang tags and product imagery, made in the same visual language as the campaign.",
    image: toImage(project("heavy-duty-remaster").developmentImages?.[1]),
    status: "Released",
    href: "/portfolio#heavy-duty-remaster",
    project: "heavy-duty-remaster",
  },
  // ŌSAKA SIX
  {
    id: "osaka-six-imagery",
    title: "ŌSAKA SIX collection imagery",
    type: "campaign",
    kind: "Street, store, interior and still life",
    description: "The campaign that gives the six artworks a world to live in, without redrawing them.",
    image: toImage(project("osaka-six").images?.[0]),
    status: "Released",
    href: "/portfolio#osaka-six",
    project: "osaka-six",
  },
  // ERASED
  {
    id: "erased-sweatshirt",
    title: "The ERASED sweatshirt",
    type: "collection",
    kind: "360GSM snow-washed sweatshirt",
    description: "Kazu's collage printed large on the back, a small wordmark on the front. A limited edition of 25 pieces.",
    image: chapterImage("erased", "garment", 1),
    status: "Released",
    href: "/portfolio#erased-garment",
    project: "erased",
    artist: "Kazuhiro Miyagawa",
    meta: project("erased").facts?.filter((f) => f.label !== "Released"),
  },
  {
    id: "erased-script",
    title: "The Script",
    type: "artefact",
    kind: "How ERASED was made · 02",
    description: method("the-script").summary,
    image: method("the-script").image,
    href: "/services#ai-solutions",
    hrefLabel: "See the production breakdown",
    project: "erased",
  },
  {
    id: "erased-cast",
    title: "The Cast",
    type: "character",
    kind: "How ERASED was made · 03",
    description: method("the-cast").summary,
    image: method("the-cast").image,
    href: "/services#ai-solutions",
    hrefLabel: "See the production breakdown",
    project: "erased",
  },
  {
    id: "erased-locations",
    title: "The Locations",
    type: "environment",
    kind: "How ERASED was made · 04",
    description: method("the-locations").summary,
    image: method("the-locations").image,
    href: "/services#ai-solutions",
    hrefLabel: "See the production breakdown",
    project: "erased",
  },
  {
    id: "erased-tapstitch",
    title: "Tapstitch competition submission",
    type: "artefact",
    kind: "ERASED · Key visual",
    description: "A key visual for a Tapstitch design competition connected to ComplexCon. A submission only: no award, selection or partnership is claimed.",
    image: chapterImage("erased", "competition", 0),
    status: "Submitted",
    href: "/portfolio#erased-competition",
    project: "erased",
  },
  // Case studies and the store
  {
    id: "case-study-artteeshow",
    title: "Case Study 001: ARTTEESHOW.",
    type: "case-study",
    kind: "Brand, store and creative output",
    description: "An independent artist-led streetwear brand from the Outer Hebrides: identity, cinematic campaigns and a complete Shopify store.",
    image: toImage(project("heavy-duty-remaster").images?.[1]),
    status: "Case study",
    href: "/case-study/artteeshow",
    hrefLabel: "Read the case study",
  },
  {
    id: "case-study-de-tha-dol",
    title: "Case Study 002: Dè Tha Dol?",
    type: "case-study",
    kind: "Community campaign and digital build",
    description: "From a T-shirt to a conversation: a Gaelic phrase turned into a community campaign and a landing experience.",
    image: toImage(project("de-tha-dol").heroImage),
    status: "Case study",
    href: "/case-study/de-tha-dol",
    hrefLabel: "Read the case study",
    project: "de-tha-dol",
    asWritten: true,
  },
  {
    id: "artteeshow-store",
    title: "artteeshow.com",
    type: "digital",
    kind: "Live Shopify store",
    description: "The ARTTEESHOW. store: editorial product pages, launch pages and the releases documented across this archive.",
    image: toImage(getService("digital-experiences").visual),
    status: "Live",
    href: "/services#digital-experiences",
    hrefLabel: "See Digital Experiences",
    external: { label: "Visit artteeshow.com", href: "https://artteeshow.com" },
    asWritten: true,
  },
];

export const ARCHIVE_ENTITIES: ArchiveEntity[] = [studio, ...projects, ...upcoming, ...films, ...series, ...detail];

/* ------------------------------------------------------------------ */
/* Relationships                                                       */
/* ------------------------------------------------------------------ */

const rel = (from: string, to: string, label: string, back: string): ArchiveRelation => ({ from, to, label, back });

export const ARCHIVE_RELATIONS: ArchiveRelation[] = [
  // The studio and its work
  ...PUBLISHED_PROJECTS.map((p) => rel("ahebrides", p.slug, p.status === "released" ? "Project" : "Original project", "Created by")),
  ...UPCOMING_PROJECTS.map((u) => rel("ahebrides", u.slug, "Upcoming", "Created by")),

  // AILLEURS.
  rel("ailleurs", "miloo", "Artwork by", "Artist collaboration"),
  rel("ailleurs", "ailleurs-collage", "Original artwork", "Starting point for"),
  rel("ailleurs-collage", "miloo", "Artwork by", "Original artwork"),
  rel("ailleurs", "ailleurs-short-film", "Released film", "Film of"),
  rel("ailleurs", "ailleurs-character", "Character development", "Developed for"),
  rel("ailleurs-short-film", "ailleurs-character", "Featuring", "Featured in"),
  rel("ailleurs", "ailleurs-campaign", "Editorial campaign", "Campaign for"),
  rel("ailleurs-campaign", "ailleurs-character", "Featuring", "Featured in"),
  rel("ailleurs", "ailleurs-launch", "Digital experience", "Developed for"),
  rel("ailleurs-launch", "artteeshow-store", "Part of", "Launch pages"),

  // THE COUNTER.
  rel("the-counter", "counter-characters", "Character studies", "Developed for"),
  rel("the-counter", "counter-environments", "Environments", "Developed for"),
  rel("the-counter", "counter-title", "Title treatment", "Developed for"),
  rel("the-counter", "counter-visual-development", "Visual development", "Developed for"),
  rel("counter-characters", "counter-environments", "Set in", "Home of"),

  // NPCs.
  rel("npcs", "key-lento", "Set in", "Setting of"),
  rel("npcs", "npcs-master-plates", "Environmental master plates", "Production process"),
  rel("npcs", "npcs-sedan", "Recurring vehicle", "Appears in"),
  rel("npcs", "npcs-boutique", "Fictional location", "Location in"),
  rel("npcs", "npcs-episode-001", "Episode 001 (in production)", "Episode of"),
  rel("npcs-master-plates", "key-lento", "Maps", "Mapped by"),
  rel("npcs-episode-001", "npcs-boutique", "Built around", "Setting of"),
  rel("npcs-boutique", "key-lento", "On the main street of", "Location"),
  rel("npcs-boutique", "artteeshow-store", "Fictional version of", "Fictional version"),

  // DÈ THA DOL?
  rel("de-tha-dol", "de-tha-dol-community-film", "Community short film", "Film of"),
  rel("de-tha-dol", "de-tha-dol-campaign", "Cultural campaign", "Campaign for"),
  rel("de-tha-dol", "de-tha-dol-tee", "Apparel", "Part of"),
  rel("de-tha-dol", "case-study-de-tha-dol", "Documented in", "Documents"),
  rel("de-tha-dol", "de-tha-dol-builds", "Digital development", "Developed for"),
  rel("de-tha-dol-builds", "case-study-de-tha-dol", "Documented in", "Documents"),
  rel("de-tha-dol-builds", "artteeshow-store", "Landing page on", "Landing page"),

  // HEAVY DUTY REMASTER
  rel("heavy-duty-remaster", "heavy-duty-identity", "Collection identity", "Identity of"),
  rel("heavy-duty-remaster", "heavy-duty-editorial", "Editorial campaigns", "Campaign for"),
  rel("heavy-duty-remaster", "heavy-duty-product", "Product imagery", "Made for"),
  rel("heavy-duty-remaster", "heavy-duty-series", "Motion series", "Campaign reels for"),
  rel("heavy-duty-remaster", "case-study-artteeshow", "Brand development, documented in", "Documents"),

  // ŌSAKA SIX
  rel("osaka-six", "kazu", "Artwork by", "Artist collaboration"),
  rel("osaka-six", "osaka-six-artworks", "Original artwork", "Translated into"),
  rel("osaka-six-artworks", "kazu", "Artwork by", "Original artwork"),
  rel("osaka-six", "osaka-six-imagery", "Collection imagery", "Campaign for"),
  rel("osaka-six", "osaka-six-series", "Motion series", "Campaign reels for"),

  // ERASED
  rel("erased", "kazu", "Artwork by", "Artist collaboration"),
  rel("erased", "osaka-six", "Related collection", "Developed into"),
  rel("erased-collage", "osaka-six-artworks", "One of", "Includes"),
  rel("erased", "erased-collage", "Original artwork", "Starting point for"),
  rel("erased-collage", "kazu", "Artwork by", "Original artwork"),
  rel("erased", "erased-sweatshirt", "Garment", "Part of"),
  rel("erased", "erased-script", "Production process", "Developed for"),
  rel("erased", "erased-cast", "Production process", "Developed for"),
  rel("erased", "erased-locations", "Production process", "Developed for"),
  rel("erased", "erased-short-film", "Released film", "Film of"),
  rel("erased", "erased-lookbook", "Motion lookbook", "Lookbook for"),
  rel("erased", "erased-tapstitch", "Competition submission", "Submitted for"),
  rel("erased-short-film", "erased-script", "Written as", "Script for"),
  rel("erased-short-film", "erased-cast", "Cast", "Cast of"),
  rel("erased-short-film", "erased-locations", "Locations", "Locations of"),
  rel("its-a-steal", "erased-sweatshirt", "Featuring", "Featured in"),
  rel("erased-sweatshirt", "artteeshow-store", "Sold through", "Product"),

  // Case studies and the store
  rel("case-study-artteeshow", "artteeshow-store", "Documents", "Documented in"),
];

/* ------------------------------------------------------------------ */
/* Queries                                                             */
/* ------------------------------------------------------------------ */

const byId = new Map(ARCHIVE_ENTITIES.map((e) => [e.id, e]));

export const getEntity = (id: string) => byId.get(id);

export interface ArchiveConnection {
  entity: ArchiveEntity;
  label: string;
}

/** Every direct connection of an entity, labelled from its point of view. */
export function connectionsOf(id: string): ArchiveConnection[] {
  const out: ArchiveConnection[] = [];
  const seen = new Set<string>();
  for (const r of ARCHIVE_RELATIONS) {
    const other = r.from === id ? r.to : r.to === id ? r.from : null;
    if (!other || seen.has(other)) continue;
    seen.add(other);
    out.push({ entity: byId.get(other)!, label: r.from === id ? r.label : r.back });
  }
  return out;
}

/** Entities the Browse project filter can choose. */
export const ARCHIVE_PROJECT_FILTERS = [
  ...PUBLISHED_PROJECTS.map((p) => ({ id: p.slug, label: p.title })),
  ...UPCOMING_PROJECTS.map((u) => ({ id: u.slug, label: `${u.title} ${u.subtitle}` })),
];

/** Entities belonging to a project: its own record, items tagged with it, and anything directly connected to it. */
export function inProject(entity: ArchiveEntity, slug: string) {
  if (entity.id === slug || entity.project === slug) return true;
  return ARCHIVE_RELATIONS.some(
    (r) => (r.from === slug && r.to === entity.id) || (r.to === slug && r.from === entity.id && entity.type !== "studio")
  );
}

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/** Search over titles, kinds, artists, project names and descriptions. */
export function matchesQuery(entity: ArchiveEntity, query: string) {
  const q = fold(query.trim());
  if (!q) return true;
  const projectTitle = entity.project ? ARCHIVE_PROJECT_FILTERS.find((p) => p.id === entity.project)?.label ?? "" : "";
  const hay = fold(
    [entity.title, entity.kind, entity.artist, projectTitle, entity.description, ARCHIVE_TYPE_LABEL[entity.type], entity.status]
      .filter(Boolean)
      .join(" ")
  );
  return q.split(/\s+/).every((word) => hay.includes(word));
}

/** Projects and upcoming projects, in portfolio order: the Explore view's ring. */
export const ARCHIVE_RING = [...projects, ...upcoming].map((e) => e.id);
