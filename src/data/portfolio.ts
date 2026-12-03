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
import dtdModelReel from "@/assets/dtd/model-reel.jpg";
import dtdKitchen from "@/assets/dtd/film-still-kitchen.jpg";
import dtdRoad from "@/assets/dtd/film-still-road.jpg";
import dtdFlatlay from "@/assets/dtd/product-flatlay.jpg";
import dtdMotion from "@/assets/dtd/motion-pass-typography.jpg";
import ailleursHero from "@/assets/portfolio/ailleurs/hero-metro-stairs.jpg";
import ailleursHeroSm from "@/assets/portfolio/ailleurs/hero-metro-stairs-sm.jpg";
import miloo from "@/assets/portfolio/ailleurs/miloo-original-collage.jpg";
import milooSm from "@/assets/portfolio/ailleurs/miloo-original-collage-sm.jpg";
import teeWhite from "@/assets/portfolio/ailleurs/tee-white.jpg";
import teeWhiteSm from "@/assets/portfolio/ailleurs/tee-white-sm.jpg";
import readingCarmine from "@/assets/portfolio/ailleurs/reading-carmine.jpg";
import readingCarmineSm from "@/assets/portfolio/ailleurs/reading-carmine-sm.jpg";
import birHakeim from "@/assets/portfolio/ailleurs/bir-hakeim-platform.jpg";
import birHakeimSm from "@/assets/portfolio/ailleurs/bir-hakeim-platform-sm.jpg";
import metroEiffel from "@/assets/portfolio/ailleurs/metro-carriage-eiffel.jpg";
import metroEiffelSm from "@/assets/portfolio/ailleurs/metro-carriage-eiffel-sm.jpg";
import apartment from "@/assets/portfolio/ailleurs/apartment-window.jpg";
import apartmentSm from "@/assets/portfolio/ailleurs/apartment-window-sm.jpg";
import kitchenWhite from "@/assets/portfolio/ailleurs/kitchen-white.jpg";
import kitchenWhiteSm from "@/assets/portfolio/ailleurs/kitchen-white-sm.jpg";
import cafeCarmine from "@/assets/portfolio/ailleurs/cafe-carmine.jpg";
import cafeCarmineSm from "@/assets/portfolio/ailleurs/cafe-carmine-sm.jpg";
import luxembourg from "@/assets/portfolio/ailleurs/luxembourg-carmine.jpg";
import luxembourgSm from "@/assets/portfolio/ailleurs/luxembourg-carmine-sm.jpg";
import counterRain from "@/assets/portfolio/counter/rain-window.jpg";
import counterRainSm from "@/assets/portfolio/counter/rain-window-sm.jpg";
import counterCafe from "@/assets/portfolio/counter/cafe-morning.jpg";
import counterCafeSm from "@/assets/portfolio/counter/cafe-morning-sm.jpg";
import counterWarmCold from "@/assets/portfolio/counter/warm-cold.jpg";
import counterWarmColdSm from "@/assets/portfolio/counter/warm-cold-sm.jpg";
import counterKitchen from "@/assets/portfolio/counter/kitchen-pass.jpg";
import counterKitchenSm from "@/assets/portfolio/counter/kitchen-pass-sm.jpg";
import counterTitle from "@/assets/portfolio/counter/title-treatment.jpg";
import counterTitleSm from "@/assets/portfolio/counter/title-treatment-sm.jpg";
import npcsBoutiqueWide from "@/assets/portfolio/npcs/boutique-wide.jpg";
import npcsBoutiqueWideSm from "@/assets/portfolio/npcs/boutique-wide-sm.jpg";
import npcsAerial from "@/assets/portfolio/npcs/aerial-establishing.jpg";
import npcsAerialSm from "@/assets/portfolio/npcs/aerial-establishing-sm.jpg";
import npcsAerialSunset from "@/assets/portfolio/npcs/aerial-sunset.jpg";
import npcsAerialSunsetSm from "@/assets/portfolio/npcs/aerial-sunset-sm.jpg";
import npcsCauseway from "@/assets/portfolio/npcs/causeway.jpg";
import npcsCausewaySm from "@/assets/portfolio/npcs/causeway-sm.jpg";
import npcsBridge from "@/assets/portfolio/npcs/bridge-sedan.jpg";
import npcsBridgeSm from "@/assets/portfolio/npcs/bridge-sedan-sm.jpg";
import npcsMainStreet from "@/assets/portfolio/npcs/main-street.jpg";
import npcsMainStreetSm from "@/assets/portfolio/npcs/main-street-sm.jpg";
import npcsStorefront from "@/assets/portfolio/npcs/storefront.jpg";
import npcsStorefrontSm from "@/assets/portfolio/npcs/storefront-sm.jpg";
import npcsMission from "@/assets/portfolio/npcs/mission-start.jpg";
import npcsMissionSm from "@/assets/portfolio/npcs/mission-start-sm.jpg";
import npcsPatrol from "@/assets/portfolio/npcs/continuity-patrol.jpg";
import npcsPatrolSm from "@/assets/portfolio/npcs/continuity-patrol-sm.jpg";
import erasedHero from "@/assets/portfolio/erased/hero-coast.jpg";
import erasedHeroSm from "@/assets/portfolio/erased/hero-coast-sm.jpg";
import erasedArtwork from "@/assets/portfolio/erased/artwork-card.jpg";
import erasedArtworkSm from "@/assets/portfolio/erased/artwork-card-sm.jpg";
import erasedFront from "@/assets/portfolio/erased/garment-front.jpg";
import erasedFrontSm from "@/assets/portfolio/erased/garment-front-sm.jpg";
import erasedBack from "@/assets/portfolio/erased/garment-back.jpg";
import erasedBackSm from "@/assets/portfolio/erased/garment-back-sm.jpg";
import erasedCarriage from "@/assets/portfolio/erased/lookbook-carriage.jpg";
import erasedCarriageSm from "@/assets/portfolio/erased/lookbook-carriage-sm.jpg";
import erasedStudio from "@/assets/portfolio/erased/lookbook-studio.jpg";
import erasedStudioSm from "@/assets/portfolio/erased/lookbook-studio-sm.jpg";
import erasedTapstitch from "@/assets/portfolio/erased/tapstitch-submission.jpg";
import erasedTapstitchSm from "@/assets/portfolio/erased/tapstitch-submission-sm.jpg";
import erasedPlates from "@/assets/portfolio/erased/location-plates.jpg";
import erasedPlatesSm from "@/assets/portfolio/erased/location-plates-sm.jpg";
import erasedBackDetail from "@/assets/portfolio/erased/back-detail.jpg";
import erasedBackDetailSm from "@/assets/portfolio/erased/back-detail-sm.jpg";
import { getFilm, type PortfolioFilm } from "./motion";

export type PortfolioCategory = "films" | "fashion" | "editorial" | "original";

export const PORTFOLIO_CATEGORIES: { id: PortfolioCategory | "all"; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "films", label: "Films & Motion" },
  { id: "fashion", label: "Fashion & Campaigns" },
  { id: "editorial", label: "Editorial Imagery" },
  { id: "original", label: "Original Projects" },
];

/** Production status is always shown publicly, so it must be accurate. */
export type ProductionStatus = "released" | "in-development" | "in-production" | "scheduled";

export const STATUS_LABEL: Record<ProductionStatus, string> = {
  released: "Released",
  "in-development": "In development",
  "in-production": "In production",
  scheduled: "Scheduled release",
};

/** Matches the `interest` values understood by the enquiry form. */
export type EnquiryInterest = "film" | "campaign" | "collection" | "brand" | "content" | "web" | "ai" | "general";

export interface PortfolioImage {
  src: string;
  alt: string;
  /** Native aspect ratio, e.g. "16/9". Media is never cropped to a different ratio. */
  ratio: string;
  caption?: string;
  /** Path under /public that mirrors this image for structured data and social sharing. */
  publicPath?: string;
  /** Smaller rendition for responsive srcset, with its pixel width and the large file's width. */
  srcSmall?: string;
  smallWidth?: number;
  width?: number;
  /** CSS object-position when a layout has to crop, to protect faces, artwork and garments. */
  focus?: string;
}

/**
 * Editorial chapter for long-form "feature" projects. The composition picks
 * how its media is arranged so each project can have its own rhythm.
 */
export interface PortfolioChapter {
  id: string;
  number: string;
  title: string;
  body?: string[];
  media?: PortfolioImage[];
  composition: "split" | "split-reverse" | "full" | "pair" | "trio" | "sequence" | "film" | "lists" | "words";
  /** Large words for the "words" composition (themes). */
  words?: string[];
  /** Labelled lists, e.g. achieved / in progress. */
  lists?: { heading: string; items: string[] }[];
  /** Small annotation shown beside or under the chapter body. */
  note?: string;
  /** Film shown by the "film" composition (defaults to the project's featured film). */
  film?: PortfolioFilm;
}

export type { PortfolioFilm } from "./motion";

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
  /** Series line under the title, e.g. "An A.HEBRIDES. Original Series". */
  subtitle?: string;
  /** Short one-line tagline set in display type. */
  tagline?: string;
  /** Plain-language classification shown in the header. */
  classification?: string;
  /** Long-form chapters (used by the "feature" layout). */
  chapters?: PortfolioChapter[];
  /** Short factual specification list (e.g. garment details). */
  facts?: { label: string; value: string }[];
  /** Line clarifying independence or rights, shown in small print. */
  disclaimer?: string;
  /** Heading for the professional-relevance note (defaults to "For your business"). */
  relevanceHeading?: string;
  /** One-line classification used by compact previews (homepage Selected Work). */
  previewLine?: string;
  /** Selects the editorial composition used to present the project. */
  layout: "collection" | "series" | "film" | "notes" | "feature";
  published: boolean;
}

/** Responsive image helper: large + small renditions at a fixed native ratio. */
function img(src: string, srcSmall: string, width: number, smallWidth: number, ratio: string) {
  return { src, srcSmall, width, smallWidth, ratio, alt: "" };
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "ailleurs",
    number: "01",
    title: "AILLEURS.",
    discipline: "Fashion Film · Creative Direction · Artist Collaboration · Editorial Campaign",
    classification: "Completed project",
    categories: ["films", "fashion", "editorial"],
    context: "ARTTEESHOW. × MILOO_INSIDE",
    tagline: "An artwork. A character. A city.",
    intro:
      "A collaboration between ARTTEESHOW. and French collage artist Miloo. Her original artwork, a cloud-headed figure caught between dream and reality, became the starting point for a complete cinematic and editorial campaign set in Paris.",
    heroImage: {
      ...img(ailleursHero, ailleursHeroSm, 2000, 1000, "16/9"),
      alt: "The AILLEURS. character, in a charcoal overcoat and the white AILLEURS. tee, climbing the steps out of a Paris Métro station",
      caption: "Campaign still · Paris Métro",
      focus: "50% 30%",
    },
    chapters: [
      {
        id: "artwork",
        number: "01",
        title: "The original artistic vision.",
        composition: "split",
        body: [
          "Everything starts with Miloo's collage: a figure in a light summer dress whose head has become a cloud. It is quiet, slightly melancholic and open to interpretation.",
          "The brief I set myself was to keep that ambiguity intact. The campaign could add a world around the artwork, but it could never explain it away.",
        ],
        media: [
          {
            ...img(miloo, milooSm, 1071, 571, "1071/1200"),
            alt: "Miloo's original Ailleurs collage: a cut-paper figure in a dress with a cloud in place of her head, on textured white paper",
            caption: "Ailleurs. Original collage by Miloo (@miloo_inside)",
          },
        ],
        note: "The artwork is Miloo's original, physical collage. It is not AI-generated.",
      },
      {
        id: "translation",
        number: "02",
        title: "From collage to cinema.",
        composition: "split-reverse",
        body: [
          "The collage was carried onto a heavyweight oversized tee in White and Carmine Red, faithful to the original artwork. Every image and frame that followed had to keep that artwork accurate and recognisable.",
          "From there the question became narrative: who would wear this figure, and where would she be going? The answer was a young woman moving through ordinary Parisian days.",
        ],
        media: [
          {
            ...img(teeWhite, teeWhiteSm, 1200, 640, "1/1"),
            alt: "The white AILLEURS. heavyweight tee with Miloo's cloud-headed figure printed centrally",
            caption: "Wearable design · White",
          },
          {
            ...img(readingCarmine, readingCarmineSm, 941, 472, "941/1672"),
            alt: "Close crop of the Carmine Red AILLEURS. tee, artwork visible, worn by a seated reader holding an open book",
            caption: "Wearable design · Carmine Red",
          },
        ],
      },
      {
        id: "continuity",
        number: "03",
        title: "One character. One wardrobe. Real places.",
        composition: "trio",
        body: [
          "Believability came from continuity. The same woman appears throughout: short, tousled blonde hair, natural skin texture, a charcoal wool overcoat, wide-leg light denim and a cream canvas tote.",
          "Locations were researched rather than invented. Bir-Hakeim station on Line 6, the view of the Eiffel Tower from the carriage window, a Parisian apartment with its tall windows, radiator and parquet. The sound design follows the same rule, built on authentic Métro ambience.",
        ],
        media: [
          {
            ...img(birHakeim, birHakeimSm, 900, 450, "9/16"),
            alt: "The AILLEURS. character walking along the elevated Bir-Hakeim Métro platform beneath its glass canopy",
            caption: "Bir-Hakeim, Line 6",
          },
          {
            ...img(metroEiffel, metroEiffelSm, 900, 450, "9/16"),
            alt: "The character holding a pole inside a Line 6 Métro carriage, the Eiffel Tower framed in the window behind her",
            caption: "Line 6 carriage",
          },
          {
            ...img(apartment, apartmentSm, 941, 472, "941/1672"),
            alt: "The character sitting on a Parisian apartment window ledge with a coffee, wearing the white AILLEURS. tee",
            caption: "Apartment, morning",
          },
        ],
      },
      {
        id: "film",
        number: "04",
        title: "The completed fashion film.",
        composition: "film",
        body: [
          "The short film follows her through the city, letting the artwork step out of the frame and into everyday life. It is quiet, observational and unhurried, closer to contemporary European cinema than to a product advert.",
          "It is AI-assisted throughout and labelled as such on release, directed for believability rather than spectacle.",
        ],
      },
      {
        id: "campaign",
        number: "05",
        title: "Editorial campaign and release.",
        composition: "pair",
        body: [
          "Alongside the film, an editorial photography series carried the same character and mood into the launch, giving each colourway its own moments: White for interior mornings, Carmine Red for the street, the café and the garden.",
        ],
        media: [
          {
            ...img(kitchenWhite, kitchenWhiteSm, 1086, 570, "1086/1448"),
            alt: "The character in the white AILLEURS. tee standing in a sunlit Paris kitchen, holding a cup",
            caption: "White · Kitchen",
          },
          {
            ...img(cafeCarmine, cafeCarmineSm, 941, 472, "941/1672"),
            alt: "The character at a Parisian café terrace in the Carmine Red AILLEURS. tee and charcoal coat, raising an espresso",
            caption: "Carmine Red · Café terrace",
          },
          {
            ...img(luxembourg, luxembourgSm, 941, 472, "941/1672"),
            alt: "The character walking through the Jardin du Luxembourg in the Carmine Red AILLEURS. tee, looking up",
            caption: "Carmine Red · Jardin du Luxembourg",
          },
        ],
      },
      {
        id: "outcomes",
        number: "06",
        title: "Project outcomes.",
        composition: "lists",
        lists: [
          {
            heading: "Delivered",
            items: [
              "A completed, publicly released cinematic fashion film",
              "A complete editorial photography campaign",
              "A consistent recurring character and wardrobe",
              "Location research and environmental accuracy across Paris",
              "Sound design built on authentic Métro ambience",
              "Accurate integration of Miloo's original artwork in both colourways",
            ],
          },
          {
            heading: "Results",
            items: [
              "More than 6,700 organic Instagram views on the film (as of 2 December 2026)",
              "A commercial limited-edition apparel release",
              "Initial sales across both colourways",
            ],
          },
        ],
      },
    ],
    featuredFilm: getFilm("ailleurs-short-film"),
    facts: [
      { label: "Garment", value: "260GSM heavyweight cotton, oversized drop-shoulder fit" },
      { label: "Colourways", value: "White, Carmine Red" },
      { label: "Edition", value: "Limited to 100 pieces" },
    ],
    capabilities: [
      "Artistic interpretation",
      "Fashion filmmaking",
      "Character continuity",
      "Creative direction",
      "Location research",
      "Editorial photography",
      "Sound design",
      "Commercial storytelling",
    ],
    credits: [
      { role: "Original artwork", name: "Miloo (@miloo_inside)", url: "https://www.instagram.com/miloo_inside/" },
      { role: "Direction, film & campaign", name: "Laurent B., A.HEBRIDES." },
      { role: "Label", name: "ARTTEESHOW.", url: "https://artteeshow.com" },
    ],
    status: "released",
    relevanceHeading: "For artists, brands and directors",
    commercialRelevance:
      "Interpreting another artist's vision and carrying it, intact, into a complete cinematic and commercial campaign: film, editorial, product and release.",
    cta: { label: "Bring your artwork or brand to the screen", interest: "film" },
    previewLine: "Fashion film / Artist collaboration",
    layout: "feature",
    published: true,
  },
  {
    slug: "the-counter",
    number: "02",
    title: "THE COUNTER.",
    subtitle: "An A.HEBRIDES. Original Series",
    classification: "Original series",
    discipline: "Psychological Drama · Screenwriting · Character Development · Cinematic Realism",
    categories: ["original", "films"],
    tagline: "Behind every service, there's another story.",
    intro:
      "A story about people, pressure and the business of keeping it all together. Drawing on twenty-five years in hospitality, THE COUNTER. explores the human stories behind an industry built on the appearance of control.",
    heroImage: {
      ...img(counterRain, counterRainSm, 2000, 1000, "2/1"),
      alt: "A woman in a dark coat stands alone on a rain-soaked pavement, seen through the café window",
      caption: "Development still",
      focus: "50% 35%",
    },
    chapters: [
      {
        id: "overview",
        number: "01",
        title: "Series overview.",
        composition: "split",
        body: [
          "Customers see the performance of hospitality: the welcome, the timing, the plate that arrives exactly as it should. The people delivering it are often living something far more complicated.",
          "The series follows them inside a contained world where professional and personal lives collide. Beyond the pressure of service, it is about ambition and loyalty, exhaustion and gossip, workplace politics, betrayal, relationships, and the moral compromises people make when their livelihoods are at stake.",
        ],
        media: [
          {
            ...img(counterCafe, counterCafeSm, 2000, 1000, "2/1"),
            alt: "Early morning inside a small café: chairs still upturned on tables, a woman in a dark coat by the door, rain on the street outside",
            caption: "Development still · Before opening",
          },
        ],
      },
      {
        id: "experience",
        number: "02",
        title: "Written from the other side of the counter.",
        composition: "words",
        body: [
          "I spent twenty-five years in hospitality, much of it in management. THE COUNTER. is built from what that time taught me about people under pressure, and about how much goes unsaid during a busy service.",
          "The ambition is drama that rings true to anyone who has worked a shift, while remaining open to everyone who has only ever sat on the other side.",
        ],
        words: ["Ambition", "Loyalty", "Exhaustion", "Gossip", "Politics", "Betrayal", "Compromise"],
      },
      {
        id: "themes",
        number: "03",
        title: "Human contradiction, not stereotypes.",
        composition: "full",
        body: [
          "No one here is simply a hero or a villain. A person can believe in loyalty and integrity until holding on to them costs something real. A generous act can mean something entirely different once you understand its context.",
          "The aim is to build revelations that do more than change what happens next. They should change how the audience understands what has already happened.",
        ],
        media: [
          {
            ...img(counterWarmCold, counterWarmColdSm, 2000, 1000, "2/1"),
            alt: "An older man in a heavy overcoat inside the warmly lit café, the cold blue street visible through the windows",
            caption: "Development still · Warm interior, cold street",
          },
        ],
      },
      {
        id: "visual-development",
        number: "04",
        title: "Character and visual development.",
        composition: "split-reverse",
        body: [
          "The visual language is grounded and mature: naturalistic colour, warm interiors against cold exteriors, real wear on real surfaces, and faces that hold their expressions rather than perform them.",
          "Character studies, environments and the title treatment are developed together, so the world feels lived in before a single scene is written for camera.",
        ],
        media: [
          {
            ...img(counterTitle, counterTitleSm, 1055, 528, "1055/1491"),
            alt: "THE COUNTER poster: tall letterforms framing a woman standing in the café at night, with the series notes in the left margin",
            caption: "Title treatment",
          },
        ],
      },
      {
        id: "approach",
        number: "05",
        title: "Cinematic production approach.",
        composition: "lists",
        body: [
          "THE COUNTER. is also a test of whether AI-assisted production can carry serious, character-led drama. That means restraint: realistic performances, deliberate framing, negative space and pacing that trusts the audience.",
        ],
        media: [
          {
            ...img(counterKitchen, counterKitchenSm, 2000, 1000, "2/1"),
            alt: "A chef leans down to look through the pass of a commercial kitchen, a loaf resting on the counter in front of the flames",
            caption: "Development still · The kitchen pass",
          },
        ],
        lists: [
          {
            heading: "Established",
            items: [
              "Original series concept",
              "Thematic and dramatic foundations",
              "Initial character development",
              "Cinematic visual development and title treatment",
              "Initial environment and character studies",
              "Teaser concepts and production direction",
              "An AI-assisted production method for dramatic storytelling",
            ],
          },
          {
            heading: "In development now",
            items: [
              "Screenplay",
              "Character relationships and narrative arcs",
              "Series structure",
              "Teaser production",
              "Funding and development opportunities",
              "Further production and technical experimentation",
            ],
          },
        ],
        note: "No pilot, teaser or episode has been released. No funding or partnerships have been secured.",
      },
    ],
    capabilities: [
      "Original screenwriting",
      "Dramatic storytelling",
      "Character development",
      "Psychological tension",
      "Directorial vision",
      "Cinematic realism",
      "Episodic development",
      "AI-assisted filmmaking",
    ],
    status: "in-development",
    relevanceHeading: "For producers and collaborators",
    commercialRelevance:
      "Original narrative development: concepts, emotionally complex characters and a serious dramatic world, built by someone who knows the setting from the inside.",
    cta: { label: "Talk about THE COUNTER.", interest: "film" },
    previewLine: "Original series / In development",
    layout: "feature",
    published: true,
  },
  {
    slug: "npcs",
    number: "03",
    title: "NPCs.",
    subtitle: "An A.HEBRIDES. Original Mini-Series",
    classification: "Original mini-series",
    discipline: "Crime Comedy · Cinematic Entertainment · Worldbuilding · Environmental Continuity",
    categories: ["original", "films"],
    tagline: "Episode 001: Grand Theft Apparel.",
    intro:
      "An original crime comedy inspired by the freedom, absurdity and environmental storytelling of open-world video games. It follows the unpredictable lives of characters who would usually exist on the edge of a bigger story.",
    heroImage: {
      ...img(npcsBoutiqueWide, npcsBoutiqueWideSm, 2000, 1000, "16/9"),
      alt: "The ARTTEESHOW. boutique on Key Lento's main street: palm trees, bougainvillea, a weathered pickup and the bait and tackle shop next door",
      caption: "Production frame · ARTTEESHOW., Key Lento",
    },
    chapters: [
      {
        id: "world",
        number: "01",
        title: "A place, not a collection of images.",
        composition: "split",
        body: [
          "NPCs. is set in Key Lento, a fictional coastal community in a fictional American state, with recurring characters, distinctive locations, dark humour and unexpected encounters.",
          "The strongest achievement so far is continuity. The aerial master plate fixes the geography. The causeway, the main street, the marina, the recurring blue sedan and the boutique all sit in consistent relation to one another, so every new scene arrives somewhere that already exists.",
        ],
        media: [
          {
            ...img(npcsAerial, npcsAerialSm, 900, 450, "9/16"),
            alt: "Aerial establishing view of the Key Lento island chain: a seaplane over turquoise water, the coastal road and the bridge to the mainland",
            caption: "Aerial master · Establishing",
          },
        ],
      },
      {
        id: "arrival",
        number: "02",
        title: "Arriving in Key Lento.",
        composition: "sequence",
        body: [
          "Read left to right, the frames below play like a single journey: from the air, across the causeway, onto the main street and up to the boutique door.",
        ],
        media: [
          {
            ...img(npcsAerialSunset, npcsAerialSunsetSm, 900, 450, "9/16"),
            alt: "Key Lento from the air at sunset: waterfront houses, jetties and a speedboat on clear water",
            caption: "01 · From the air",
          },
          {
            ...img(npcsCauseway, npcsCausewaySm, 900, 450, "9/16"),
            alt: "The blue sedan crossing the long causeway into the Keys, the city skyline behind",
            caption: "02 · The causeway",
          },
          {
            ...img(npcsBridge, npcsBridgeSm, 901, 450, "9/16"),
            alt: "Front view of the blue sedan and its two occupants on the coastal bridge",
            caption: "03 · The recurring vehicle",
          },
          {
            ...img(npcsMainStreet, npcsMainStreetSm, 900, 450, "9/16"),
            alt: "Key Lento main street: bait and tackle shop, liquor store, the blue sedan heading toward the marina",
            caption: "04 · Main street",
          },
          {
            ...img(npcsStorefront, npcsStorefrontSm, 900, 450, "9/16"),
            alt: "The ARTTEESHOW. Key Lento storefront with existing ARTTEESHOW. designs in the window, including Dè Tha Dol? and AILLEURS.",
            caption: "05 · The boutique",
          },
        ],
      },
      {
        id: "episode",
        number: "03",
        title: "Episode 001: Grand Theft Apparel.",
        composition: "pair",
        body: [
          "The first episode is built around the ARTTEESHOW. boutique. The brand lives inside the world through clothing, locations and events in the story, rather than as an advert dropped into it.",
          "The episode is in production. It has not been released.",
        ],
        media: [
          {
            ...img(npcsMission, npcsMissionSm, 900, 450, "9/16"),
            alt: "Mission start: a man climbs out of the blue sedan outside the ARTTEESHOW. boutique, grinning, while the driver waits",
            caption: "Mission start",
          },
          {
            ...img(npcsPatrol, npcsPatrolSm, 900, 450, "9/16"),
            alt: "Two patrol officers beside their car outside the boutique as the blue sedan waits at the kerb",
            caption: "Continuity plate · Same street, same car",
          },
        ],
      },
      {
        id: "status",
        number: "04",
        title: "Where it stands.",
        composition: "lists",
        lists: [
          {
            heading: "Established",
            items: [
              "Original mini-series concept",
              "The fictional coastal community of Key Lento",
              "Recurring environmental reference imagery",
              "Consistent geography between locations",
              "Recurring character and vehicle references",
              "The fictional ARTTEESHOW. boutique, stocked with real ARTTEESHOW. designs",
              "The premise for Episode 001",
            ],
          },
          {
            heading: "In production",
            items: ["Episode 001: Grand Theft Apparel"],
          },
        ],
      },
    ],
    capabilities: [
      "Worldbuilding",
      "Environmental continuity",
      "Production design",
      "Character consistency",
      "Crime comedy",
      "Cinematic storytelling",
      "Integrated brand entertainment",
    ],
    status: "in-production",
    disclaimer:
      "NPCs. is an independent original production inspired by open-world game culture. It is not affiliated with, endorsed by or connected to any video game publisher or franchise, and it is not a playable game.",
    relevanceHeading: "For brands and studios",
    commercialRelevance:
      "Persistent fictional worlds with real visual continuity, and entertainment-led brand integration that gives a product a place in the story.",
    cta: { label: "Explore branded entertainment", interest: "film" },
    previewLine: "Original mini-series / In production",
    layout: "feature",
    published: true,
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
    featuredFilm: getFilm("de-tha-dol-community-film"),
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
    slug: "heavy-duty-remaster",
    number: "05",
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
    number: "06",
    title: "ŌSAKA SIX",
    discipline: "Artist Collaboration · Fashion Campaign · Visual Storytelling",
    categories: ["fashion", "editorial"],
    context: "ARTTEESHOW. × Kazuhiro Miyagawa",
    intro:
      "Six collage artworks by Kazuhiro Miyagawa, translated into six heavyweight garments and one connected campaign. The artwork leads. The campaign exists to give it a world to live in. One of the six, ERASED, later became a sweatshirt with its own film and campaign (Project 07).",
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
    number: "07",
    title: "ERASED",
    classification: "Completed project",
    discipline: "Fashion Film · Artist Collaboration · Product Campaign · Creative Direction",
    categories: ["films", "fashion", "editorial"],
    context: "ARTTEESHOW. × Kazuhiro Miyagawa",
    tagline: "The world went grey. He didn't.",
    intro:
      "ERASED is the first ARTTEESHOW. piece that isn't a tee. A collage by Kazuhiro Miyagawa, one of the six works of ŌSAKA SIX, became a limited heavyweight sweatshirt, and that single garment became the centre of a short film, a motion lookbook, a competition submission and an editorial campaign.",
    heroImage: {
      ...img(erasedHero, erasedHeroSm, 2000, 1000, "2000/1096"),
      alt: "A figure in the Jujube Red ERASED sweatshirt sits on Hebridean rocks at sunset, Kazu's collage portrait printed large on the back",
      caption: "Campaign still · Outer Hebrides",
      publicPath: "/media/erased-campaign.jpg",
      focus: "50% 40%",
    },
    chapters: [
      {
        id: "artwork",
        number: "01",
        title: "Kazu's original artwork.",
        composition: "split",
        body: [
          "Kazuhiro Miyagawa (Kazu, @cor_aze) cuts printed matter apart and rebuilds it into images that refuse to resolve. ERASED takes a 1960s portrait, brushes out the eyes and stamps a serial number on the temple: the subject removed from her own picture.",
          "Kazu made the artwork. ARTTEESHOW. made it wearable: first on a tee as part of ŌSAKA SIX, then, for this release, on a sweatshirt.",
        ],
        media: [
          {
            ...img(erasedArtwork, erasedArtworkSm, 1080, 540, "4/5"),
            alt: "How ERASED was made, card one: Kazu's collage portrait beside the Jujube Red sweatshirt, shown back and front",
            caption: "The collage by Kazu, and the sweatshirt, back and front",
          },
        ],
      },
      {
        id: "garment",
        number: "02",
        title: "The garment.",
        composition: "pair",
        body: [
          "A 360GSM snow-washed sweatshirt with an oversized fit and dropped shoulders. The front carries only a small ARTTEESHOW. wordmark on the chest. The back carries Kazu's collage, printed large.",
          "The campaign leads with Jujube Red, a muted, washed red that holds against grey stone and black and white cities alike. The release was limited to 25 pieces and will not be reprinted.",
        ],
        media: [
          {
            ...img(erasedFront, erasedFrontSm, 1200, 600, "2496/3312"),
            alt: "A young man in the Jujube Red ERASED sweatshirt and black beanie sits on a harbour wall, the ARTTEESHOW. wordmark visible on the chest",
            caption: "Front · ARTTEESHOW. wordmark",
          },
          {
            ...img(erasedBack, erasedBackSm, 1200, 600, "2496/3312"),
            alt: "The Jujube Red ERASED sweatshirt laid flat on coastal rocks, Kazu's collage printed across the back",
            caption: "Back · Kazu's collage, printed large",
          },
        ],
      },
      {
        id: "film",
        number: "03",
        title: "The short film.",
        composition: "film",
        film: getFilm("erased-short-film"),
        body: [
          "The launch film drains the colour out of everything except the sweatshirt. Four scenes, one location each, built around a single figure on a station platform as the city goes grey around him.",
          "It was released on 2 October 2026, the evening before the drop, made to be watched with the sound on.",
        ],
        media: [
          {
            ...img(erasedPlates, erasedPlatesSm, 1080, 540, "4/5"),
            alt: "How ERASED was made, card four: the platform look reference and three empty location plates for the carriage, the backstreet and the basement",
            caption: "Process · One look reference, three location plates",
          },
        ],
      },
      {
        id: "lookbook",
        number: "04",
        title: "The lookbook.",
        composition: "film",
        film: getFilm("erased-lookbook"),
        body: [
          "A separate piece of work from the film: a motion lookbook with four looks in four places. Ōsaka, the basement, the laundry and Glasgow. The world stays black and white; only the sweatshirts keep their colour.",
          "It opens on Jujube Red in Ōsaka and closes on Jujube Red in Glasgow: the artist in Japan, the label in Scotland, one garment in between.",
        ],
        media: [
          {
            ...img(erasedCarriage, erasedCarriageSm, 900, 450, "1536/2752"),
            alt: "Black and white train carriage; a young man in the Jujube Red ERASED sweatshirt sits alone, headphones round his neck",
            caption: "Look · Ōsaka, Jujube Red",
          },
        ],
      },
      {
        id: "competition",
        number: "05",
        title: "A competition submission.",
        composition: "split-reverse",
        body: [
          "ERASED was also developed into a key visual for a Tapstitch design competition connected to ComplexCon: the sweatshirt on a Hebridean headland at sunset, framed as an exhibition of Kazu's work.",
          "It is shown here as what it is: a competition submission. It does not represent an award, a selection or a partnership.",
        ],
        media: [
          {
            ...img(erasedTapstitch, erasedTapstitchSm, 1200, 600, "2496/3312"),
            alt: "A figure in the Jujube Red ERASED sweatshirt sits on a clifftop facing the sunset over the sea, with the ERASED title and partner logos along the bottom",
            caption: "Competition submission · Tapstitch, ComplexCon",
          },
        ],
        note: "Separately, the sweatshirt was put forward for Hero Product of the Year in the XyberDreams Hero Product Awards, decided by public vote. That entry is unrelated to Tapstitch, and no result is claimed here.",
      },
      {
        id: "editorial",
        number: "06",
        title: "The editorial campaign.",
        composition: "pair",
        body: [
          "Around the film and the lookbook, the editorial imagery holds the same rules: real places, available light, and Kazu's artwork reproduced exactly, never redrawn or simplified.",
        ],
        media: [
          {
            ...img(erasedBackDetail, erasedBackDetailSm, 1200, 600, "1448/1810"),
            alt: "Close view of the back of the Jujube Red ERASED sweatshirt at dusk, the collage portrait and its barcode sharp against the snow-washed fleece",
            caption: "Garment detail · The back print",
          },
          {
            ...img(erasedStudio, erasedStudioSm, 900, 450, "1536/2752"),
            alt: "Black and white rehearsal room: a drummer seen from behind in the ERASED sweatshirt, the collage visible on his back",
            caption: "Rehearsal room · Snow-Washed Black",
          },
        ],
      },
    ],
    facts: [
      { label: "Garment", value: "360GSM snow-washed sweatshirt, oversized fit" },
      { label: "Colourways", value: "Jujube Red, Blackish Green, Snow-Washed Black" },
      { label: "Edition", value: "25 pieces, never reprinted" },
      { label: "Released", value: "3 October 2026" },
    ],
    capabilities: [
      "Artist collaboration",
      "Product interpretation",
      "Fashion filmmaking",
      "Editorial photography",
      "Motion lookbook production",
      "Garment fidelity",
      "Multi-format campaign development",
      "Creative competition production",
    ],
    credits: [
      { role: "Original artwork", name: "Kazuhiro Miyagawa (@cor_aze)", url: "https://www.instagram.com/cor_aze/" },
      { role: "Direction, film & campaign", name: "Laurent B., A.HEBRIDES." },
      { role: "Music", name: "Urban Dreams by Lucid Call" },
      { role: "Label", name: "ARTTEESHOW.", url: "https://artteeshow.com" },
    ],
    status: "released",
    relevanceHeading: "For artists and brands",
    commercialRelevance:
      "One product, carried across every format a launch needs: film, lookbook, editorial, product imagery and a competition entry, all holding the same artwork and the same visual rules.",
    cta: { label: "Plan a product launch campaign", interest: "campaign" },
    layout: "feature",
    published: true,
  },
  {
    slug: "its-a-steal",
    number: "08",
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
];

export const PUBLISHED_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => p.published);

/**
 * Upcoming work, announced as a teaser after the published projects. Never
 * numbered, never counted with them and never given dates, specifications or
 * availability until they exist.
 */
export interface UpcomingProject {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  statusLabel: string;
  context: string;
  categories: PortfolioCategory[];
  /** Plain description for the archive and structured listings. */
  description: string;
}

export const UPCOMING_PROJECTS: UpcomingProject[] = [
  {
    slug: "ash-long-remaster",
    title: "THE ASH LONG.",
    subtitle: "COLLECTION REMASTER.",
    tagline: "A collection revisited. A new visual chapter.",
    statusLabel: "In development / Coming soon",
    context: "ARTTEESHOW.",
    categories: ["fashion"],
    description:
      "An earlier ARTTEESHOW. collection, revisited with a new visual chapter. In development: no campaign has been released yet.",
  },
];

export function getProject(slug: string): PortfolioProject | undefined {
  return PUBLISHED_PROJECTS.find((p) => p.slug === slug);
}

/** Link into the homepage enquiry form, preselecting the visitor's area of interest. */
export function enquiryHref(interest: EnquiryInterest = "general"): string {
  return interest === "general" ? "/#contact" : `/?interest=${interest}#contact`;
}
