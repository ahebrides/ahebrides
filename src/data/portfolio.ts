/**
 * Portfolio content model.
 *
 * One entry per project. Every optional field disappears gracefully in the
 * UI when it is missing, so a project can be published with only the material
 * that genuinely exists. Projects with `published: false` are kept here as a
 * record (and listed in docs/portfolio-asset-inventory.md) but are never
 * rendered, linked or exposed in structured data until real assets arrive.
 *
 * The `slug` doubles as the on-page anchor (/portfolio#slug) and as the
 * future path segment if a project gets its own page (/portfolio/slug).
 */

import atsHero from "@/assets/ats-hero.jpg";
import atsHeavyDuty from "@/assets/ats-heavyduty.jpg";
import atsCastle from "@/assets/ats-castle.jpg";
import atsWhiteTee from "@/assets/ats-white-tee.jpg";
import atsRain from "@/assets/ats-rain.jpg";
import atsPack1 from "@/assets/ats-pack-1.jpg";
import atsPack2 from "@/assets/ats-pack-2.jpg";
import atsRack from "@/assets/ats-rack.jpg";
import osakaStreet from "@/assets/ats-osaka.jpg";
import osakaStore from "@/assets/artteeshow-1.jpeg";
import osakaBaroque from "@/assets/artteeshow-2.jpg";
import osakaFlatlay from "@/assets/artteeshow-3.jpg";
import dtdHero from "@/assets/dtd/hero-poster.jpg";
import dtdFilmCover from "@/assets/dtd/film-cover.jpg";
import dtdModelReel from "@/assets/dtd/model-reel.jpg";
import dtdKitchen from "@/assets/dtd/film-still-kitchen.jpg";
import dtdRoad from "@/assets/dtd/film-still-road.jpg";
import dtdFlatlay from "@/assets/dtd/product-flatlay.jpg";
import dtdMotion from "@/assets/dtd/motion-pass-typography.jpg";

export type PortfolioCategory = "films" | "fashion" | "editorial" | "original";

export const PORTFOLIO_CATEGORIES: { id: PortfolioCategory | "all"; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "films", label: "Films & Motion" },
  { id: "fashion", label: "Fashion & Campaigns" },
  { id: "editorial", label: "Editorial Imagery" },
  { id: "original", label: "Original Projects" },
];

/** Production status is always shown publicly, so it must be accurate. */
export type ProductionStatus = "released" | "in-development" | "scheduled";

export const STATUS_LABEL: Record<ProductionStatus, string> = {
  released: "Released",
  "in-development": "In development",
  scheduled: "Scheduled release",
};

/** Matches the `interest` values understood by the enquiry form. */
export type EnquiryInterest = "film" | "campaign" | "collection" | "web" | "ai" | "general";

export interface PortfolioImage {
  src: string;
  alt: string;
  /** Native aspect ratio, e.g. "16/9". Media is never cropped to a different ratio. */
  ratio: string;
  caption?: string;
  /** Path under /public that mirrors this image for structured data and social sharing. */
  publicPath?: string;
}

export interface PortfolioFilm {
  title: string;
  description: string;
  poster: PortfolioImage;
  /** Where the film is actually hosted. Only verified, published URLs. */
  watchUrl: string;
  platform: string;
  /** ISO 8601 duration, only when confirmed. */
  duration?: string;
  durationLabel?: string;
  orientation: "vertical" | "horizontal";
  /** ISO date, only when confirmed. */
  uploadDate?: string;
}

export interface PortfolioCredit {
  role: string;
  name: string;
  url?: string;
}

export interface PortfolioProject {
  slug: string;
  number: string;
  title: string;
  /** Short discipline line shown under the title. */
  discipline: string;
  categories: PortfolioCategory[];
  /** Brand or context the work was made for. */
  context?: string;
  year?: string;
  intro: string;
  objective?: string;
  capabilities: string[];
  featuredFilm?: PortfolioFilm;
  clips?: PortfolioFilm[];
  heroImage?: PortfolioImage;
  images?: PortfolioImage[];
  developmentImages?: PortfolioImage[];
  credits?: PortfolioCredit[];
  status: ProductionStatus;
  statusNote?: string;
  caseStudy?: { label: string; href: string };
  externalLink?: { label: string; href: string };
  commercialRelevance?: string;
  cta?: { label: string; interest: EnquiryInterest };
  /** Selects the editorial composition used to present the project. */
  layout: "collection" | "series" | "film" | "notes";
  published: boolean;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "heavy-duty-remaster",
    number: "01",
    title: "HEAVY DUTY REMASTER",
    discipline: "Fashion Campaign · Creative Direction · Editorial",
    categories: ["fashion", "editorial"],
    context: "ARTTEESHOW.",
    intro:
      "A collection of eight heavyweight graphic tees, remastered under one visual language. The brief was never eight product shots. It was one campaign world that every garment could live inside.",
    objective:
      "Give a growing collection a consistent identity across street, studio and packaging, so each new piece reads as part of the same story.",
    capabilities: [
      "Collection art direction",
      "Fashion editorial imagery",
      "Campaign production",
      "Garment presentation",
      "Packaging and unboxing",
    ],
    heroImage: {
      src: atsHero,
      alt: "Model in a white Heavy Duty tee with a black heart print, leaning on a painted van lettered HEAVY DUTY",
      ratio: "16/9",
      publicPath: "/og/case-study-artteeshow.jpg",
    },
    images: [
      { src: atsCastle, alt: "Olive Heavy Duty tee with black heart print under a leather jacket, in front of a Scottish castle", ratio: "571/1024", caption: "Location editorial" },
      { src: atsWhiteTee, alt: "White heavyweight ARTTEESHOW. logo tee photographed against frosted glass", ratio: "571/1024", caption: "Studio editorial" },
      { src: atsRain, alt: "Olive heavyweight graphic tee photographed at night in a rain-soaked brick alley", ratio: "682/1024", caption: "Night editorial" },
    ],
    developmentImages: [
      { src: atsHeavyDuty, alt: "Alternate frame of the Heavy Duty van campaign", ratio: "16/9", caption: "Campaign frame" },
      { src: atsPack1, alt: "Heavy Duty tee in a frosted bag with an ARTTEESHOW. hang tag", ratio: "824/1024", caption: "Packaging" },
      { src: atsPack2, alt: "ARTTEESHOW. packaging flat lay with custom card", ratio: "824/1024", caption: "Packaging" },
    ],
    status: "released",
    caseStudy: { label: "Case Study 001: ARTTEESHOW.", href: "/case-study/artteeshow" },
    externalLink: { label: "artteeshow.com", href: "https://artteeshow.com" },
    commercialRelevance:
      "A cohesive campaign for an apparel collection, rather than a folder of disconnected product images. The same approach works for any brand launching a range.",
    cta: { label: "Develop your next collection campaign", interest: "collection" },
    layout: "collection",
    published: true,
  },
  {
    slug: "osaka-six",
    number: "02",
    title: "ŌSAKA SIX",
    discipline: "Artist Collaboration · Fashion Campaign · Visual Storytelling",
    categories: ["fashion", "editorial"],
    context: "ARTTEESHOW. × Kazuhiro Miyagawa",
    intro:
      "Six collage artworks by Kazuhiro Miyagawa, translated into six heavyweight garments and one connected campaign. The artwork leads. The campaign exists to give it a world to live in.",
    objective:
      "Present an artist's existing visual language as a coherent series, keeping each original collage intact while building continuity across all six designs.",
    capabilities: [
      "Artist collaboration",
      "Collection identity",
      "Art direction",
      "Editorial and street photography",
      "Campaign poster design",
    ],
    heroImage: {
      src: atsRack,
      alt: "The six Ōsaka Six collage tees hanging on a rail in a street-facing shop window",
      ratio: "1024/571",
      caption: "The six designs, one rail",
      publicPath: "/og/portfolio.jpg",
    },
    images: [
      { src: osakaStreet, alt: "Model in the grey Ōsaka Six collage tee walking through a busy city street", ratio: "1024/571", caption: "Street" },
      { src: osakaStore, alt: "Model in the grey Ōsaka Six collage tee inside a crowded clothing store", ratio: "928/1152", caption: "Store" },
      { src: osakaBaroque, alt: "Burgundy Ōsaka Six tee with sepia collage artwork, photographed in an ornate interior", ratio: "1394/1732", caption: "Interior" },
      { src: osakaFlatlay, alt: "Navy Ōsaka Six tee with red collage artwork laid on a white plinth", ratio: "928/1152", caption: "Still life" },
    ],
    credits: [
      { role: "Original artwork", name: "Kazuhiro Miyagawa" },
      { role: "Creative direction & campaign", name: "Laurent B., A.HEBRIDES." },
      { role: "Label", name: "ARTTEESHOW.", url: "https://artteeshow.com" },
    ],
    status: "released",
    commercialRelevance:
      "Translating an artist's existing work into a commercial campaign without diluting it. Relevant to galleries, artists and brands working with licensed artwork.",
    cta: { label: "Have a campaign in mind?", interest: "campaign" },
    layout: "series",
    published: true,
  },
  {
    slug: "erased",
    number: "03",
    title: "ERASED",
    discipline: "Fashion Film · Artist Collaboration · Product Campaign",
    categories: ["films", "fashion", "editorial"],
    context: "ARTTEESHOW. × Kazuhiro Miyagawa",
    intro:
      "A limited-edition heavyweight sweatshirt featuring collage artwork by Kazuhiro Miyagawa, presented through cinematic product storytelling.",
    capabilities: ["Cinematic product storytelling", "Editorial fashion photography", "Art direction"],
    credits: [{ role: "Original artwork", name: "Kazuhiro Miyagawa" }],
    status: "released",
    commercialRelevance: "A distinctive visual world built around a single product.",
    cta: { label: "Commission a product film", interest: "film" },
    layout: "film",
    // Awaiting campaign imagery and released footage. See asset inventory.
    published: false,
  },
  {
    slug: "de-tha-dol",
    number: "04",
    title: "DÈ THA DOL?",
    discipline: "Community Film · Cultural Storytelling · Campaign",
    categories: ["films", "fashion"],
    context: "ARTTEESHOW.",
    intro:
      "A Scottish Gaelic greeting turned into a community campaign. Island voices, a remastered heavyweight tee, motion design and a 34-second vertical film, made with the people the phrase belongs to.",
    objective:
      "Connect a product to the culture it came from, and invite the community into the campaign rather than talking at it.",
    capabilities: [
      "Community filmmaking",
      "Motion design",
      "Campaign direction",
      "Shopify landing experience",
      "Cultural storytelling",
    ],
    featuredFilm: {
      title: "Dè Tha Dol? Community Short Film",
      description:
        "A 34-second vertical community film combining genuine contributor voices, Outer Hebrides landscapes and clearly disclosed AI-created characters.",
      poster: {
        src: dtdFilmCover,
        alt: "Cover frame of the Dè Tha Dol? community short film",
        ratio: "9/16",
        publicPath: "/media/de-tha-dol-film-cover.jpg",
      },
      watchUrl: "https://www.instagram.com/art_tee_show/reel/DfsUyaBovHb/",
      platform: "Instagram",
      duration: "PT34S",
      durationLabel: "34 seconds · 9:16",
      orientation: "vertical",
    },
    heroImage: {
      src: dtdHero,
      alt: "Dè Tha Dol? campaign key visual",
      ratio: "16/9",
      publicPath: "/og/case-study-de-tha-dol.jpg",
    },
    images: [
      { src: dtdKitchen, alt: "Film still: woman in a purple Dè Tha Dol? tee at a Hebridean kitchen table", ratio: "571/1024", caption: "Film still" },
      { src: dtdModelReel, alt: "Young man in a sand Dè Tha Dol? tee on Hebridean moorland", ratio: "648/1152", caption: "Campaign portrait" },
      { src: dtdFlatlay, alt: "Dè Tha Dol? 260GSM remaster flat lay", ratio: "682/1024", caption: "Product" },
    ],
    developmentImages: [
      { src: dtdRoad, alt: "Film still: man in a brown Dè Tha Dol? tee on a single-track moorland road", ratio: "1024/571", caption: "Film still" },
      { src: dtdMotion, alt: "Motion design pass refining Gaelic typography", ratio: "1024/603", caption: "Motion pass 3" },
    ],
    status: "released",
    caseStudy: { label: "Case Study 002: Dè Tha Dol?", href: "/case-study/de-tha-dol" },
    externalLink: { label: "artteeshow.com/pages/de-tha-dol", href: "https://artteeshow.com/pages/de-tha-dol" },
    commercialRelevance:
      "Creative production that connects a product or organisation with a specific community and its identity. Relevant to cultural bodies, local businesses and heritage brands.",
    cta: { label: "Let's discuss your project", interest: "film" },
    layout: "film",
    published: true,
  },
  {
    slug: "its-a-steal",
    number: "05",
    title: "IT'S A STEAL.",
    discipline: "Commercial Film · Advertising · Comedy",
    categories: ["films"],
    context: "ARTTEESHOW.",
    intro:
      "A Black Friday campaign told as a fictional museum heist involving the ERASED sweatshirt.",
    capabilities: ["Short-form commercial filmmaking", "Narrative advertising", "Editing and pacing"],
    status: "released",
    cta: { label: "Commission a film", interest: "film" },
    layout: "film",
    // Awaiting the released campaign film URL and selected stills.
    published: false,
  },
  {
    slug: "ailleurs",
    number: "06",
    title: "AILLEURS.",
    discipline: "Artist Collaboration · Fashion Film · Editorial",
    categories: ["films", "fashion", "editorial"],
    context: "ARTTEESHOW. × Miloo",
    intro:
      "Original collage artwork by French artist Miloo, featuring a cloud-headed figure, translated into a cinematic narrative set in Paris.",
    capabilities: ["Artist-led creative development", "Character consistency", "Campaign filmmaking"],
    credits: [{ role: "Original artwork", name: "Miloo (@miloo_inside)", url: "https://www.instagram.com/miloo_inside/" }],
    status: "scheduled",
    statusNote: "Collection release scheduled for 1 December 2026.",
    layout: "film",
    // Awaiting the published film URL and approved editorial imagery. Case Study 003 not yet published.
    published: false,
  },
  {
    slug: "the-counter",
    number: "07",
    title: "THE COUNTER.",
    discipline: "Original Project · Cinematic Development",
    categories: ["original", "films"],
    intro:
      "An original cinematic project drawn from twenty-five years in hospitality. The pressure, the people and the small dramas of a working shift, told by someone who has stood on both sides of the counter.",
    capabilities: ["Dramatic storytelling", "Character development", "Cinematography", "Atmosphere and environments"],
    status: "in-development",
    statusNote: "In development. No film has been released.",
    commercialRelevance:
      "Narrative filmmaking that goes beyond product advertising: the same craft behind branded short films and story-led campaigns.",
    cta: { label: "Talk about a narrative film", interest: "film" },
    layout: "notes",
    published: true,
  },
  {
    slug: "npcs",
    number: "08",
    title: "NPCs.",
    discipline: "Original Project · Experimental Filmmaking",
    categories: ["original", "films"],
    intro:
      "An experimental cinematic universe inspired by open-world video games, character-driven comedy and the absurdity of everyday life.",
    capabilities: ["World-building", "Character continuity", "Environmental design", "Satirical storytelling"],
    status: "in-development",
    statusNote: "In development. No episodes have been released.",
    commercialRelevance:
      "Original branded entertainment and fictional world-building, for brands that want a story audiences return to.",
    cta: { label: "Explore branded entertainment", interest: "film" },
    layout: "notes",
    published: true,
  },
];

export const PUBLISHED_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => p.published);

export function getProject(slug: string): PortfolioProject | undefined {
  return PUBLISHED_PROJECTS.find((p) => p.slug === slug);
}

/** Link into the homepage enquiry form, preselecting the visitor's area of interest. */
export function enquiryHref(interest: EnquiryInterest = "general"): string {
  return interest === "general" ? "/#contact" : `/?interest=${interest}#contact`;
}
