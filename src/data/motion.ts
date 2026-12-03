/**
 * Motion catalogue: the single record of every published film or clip.
 *
 * Portfolio projects reference these records by id (see `getFilm`), so a film
 * is described once and appears identically in the portfolio and in the
 * /motion archive. Only verified, published destinations belong here: no
 * guessed shortcodes, no generic account links, no unreleased work presented
 * as finished. Optional fields disappear in the UI when they are missing.
 */

import ailleursPoster from "@/assets/portfolio/ailleurs/film-poster.jpg";
import ailleursPosterSm from "@/assets/portfolio/ailleurs/film-poster-sm.jpg";
import erasedPoster from "@/assets/portfolio/erased/film-platform.jpg";
import erasedPosterSm from "@/assets/portfolio/erased/film-platform-sm.jpg";
import lookbookPoster from "@/assets/portfolio/erased/lookbook-cover.jpg";
import lookbookPosterSm from "@/assets/portfolio/erased/lookbook-cover-sm.jpg";
import stealPoster from "@/assets/motion/its-a-steal-cover.jpg";
import stealPosterSm from "@/assets/motion/its-a-steal-cover-sm.jpg";
import dtdFilmCover from "@/assets/dtd/film-cover.jpg";
import atsHero from "@/assets/ats-hero.jpg";
import atsRack from "@/assets/ats-rack.jpg";

export interface MotionPoster {
  src: string;
  alt: string;
  /** Native aspect ratio, e.g. "9/16". */
  ratio: string;
  srcSmall?: string;
  smallWidth?: number;
  width?: number;
  /** Path under /public mirroring the poster, for structured data. */
  publicPath?: string;
}

export type MotionCategory =
  | "short-film"
  | "fashion-film"
  | "commercial"
  | "lookbook"
  | "reel"
  | "experiment"
  | "original";

export const MOTION_CATEGORY_LABEL: Record<MotionCategory, string> = {
  "short-film": "Short film",
  "fashion-film": "Fashion film",
  commercial: "Commercial campaign",
  lookbook: "Lookbook",
  reel: "Reel",
  experiment: "Motion experiment",
  original: "Original series",
};

/** One place a film can be watched. A film may be published on several platforms. */
export interface FilmVersion {
  platform: string;
  url: string;
}

export type SeriesId = "heavy-duty-series" | "osaka-six-series";

export interface PortfolioFilm {
  /** Stable identifier, used by portfolio projects to reference the film. */
  id: string;
  title: string;
  description: string;
  /** Approved poster frame. Films in a series may be listed without one. */
  poster?: MotionPoster;
  /** Campaign series this film belongs to (one record, grouped, never duplicated). */
  series?: SeriesId;
  /** Primary verified destination. */
  watchUrl: string;
  platform: string;
  /** Further verified destinations for the same film, if any. */
  versions?: FilmVersion[];
  /** ISO 8601 duration, only when confirmed. */
  duration?: string;
  durationLabel?: string;
  orientation: "vertical" | "horizontal";
  /** ISO date of publication, only when confirmed. */
  uploadDate?: string;
  /** Slug of the portfolio project the film belongs to. */
  project?: string;
  category: MotionCategory;
  status: "released";
  credits?: { role: string; name: string }[];
}

export const MOTION_FILMS: PortfolioFilm[] = [
  {
    id: "ailleurs-short-film",
    title: "AILLEURS. Short film",
    description:
      "An AI-assisted short fashion film inspired by Ailleurs., an original collage by French artist Miloo, following a recurring character through everyday Paris.",
    poster: {
      src: ailleursPoster,
      srcSmall: ailleursPosterSm,
      width: 941,
      smallWidth: 472,
      ratio: "941/1672",
      alt: "AILLEURS. film poster: a cloud-shaped hole torn in dark paper above the title, Miloo × ARTTEESHOW.",
      publicPath: "/media/ailleurs-film-poster.jpg",
    },
    watchUrl: "https://www.instagram.com/art_tee_show/reel/DgXBpxvIFoI/",
    platform: "Instagram",
    durationLabel: "9:16",
    orientation: "vertical",
    uploadDate: "2026-11-30",
    project: "ailleurs",
    category: "fashion-film",
    status: "released",
    credits: [
      { role: "Original artwork", name: "Miloo" },
      { role: "Direction", name: "A.HEBRIDES." },
    ],
  },
  {
    id: "erased-short-film",
    title: "ERASED. The short film",
    description:
      "A four-scene fashion film: a city drained to black and white, and one figure on a station platform who keeps his colour.",
    poster: {
      src: erasedPoster,
      srcSmall: erasedPosterSm,
      width: 1122,
      smallWidth: 560,
      ratio: "1122/1402",
      alt: "A young man in headphones and the Jujube Red ERASED sweatshirt sits on a platform bench, back to camera, as a train passes in black and white",
      publicPath: "/media/erased-film-poster.jpg",
    },
    watchUrl: "https://www.instagram.com/art_tee_show/reel/DeAPCu6IrXB/",
    platform: "Instagram",
    durationLabel: "9:16 · Sound on",
    orientation: "vertical",
    uploadDate: "2026-10-02",
    project: "erased",
    category: "fashion-film",
    status: "released",
    credits: [
      { role: "Film", name: "A.HEBRIDES." },
      { role: "Artwork", name: "Kazuhiro Miyagawa (Kazu)" },
      { role: "Music", name: "Urban Dreams by Lucid Call" },
    ],
  },
  {
    id: "erased-lookbook",
    title: "ERASED. The lookbook",
    description:
      "Four looks, four places, one track. A black and white world in which only the sweatshirts keep their colour: Ōsaka, the basement, the laundry and Glasgow.",
    poster: {
      src: lookbookPoster,
      srcSmall: lookbookPosterSm,
      width: 1080,
      smallWidth: 540,
      ratio: "9/16",
      alt: "ERASED lookbook cover: a man in the Jujube Red sweatshirt walks away down a night street past a lit corner shop",
      publicPath: "/media/erased-lookbook-cover.jpg",
    },
    watchUrl: "https://www.instagram.com/art_tee_show/reel/DfVJl6EoEZb/",
    platform: "Instagram",
    durationLabel: "9:16",
    orientation: "vertical",
    uploadDate: "2026-11-04",
    project: "erased",
    category: "lookbook",
    status: "released",
    credits: [
      { role: "Artwork", name: "Kazuhiro Miyagawa (Kazu)" },
      { role: "Music", name: "Urban Dreams by Lucid Call" },
    ],
  },
  {
    id: "its-a-steal",
    title: "IT'S A STEAL.",
    description:
      "A short Black Friday campaign film for ARTTEESHOW., staged as a getaway down the steps of a museum in the ERASED sweatshirt.",
    poster: {
      src: stealPoster,
      srcSmall: stealPosterSm,
      width: 1080,
      smallWidth: 540,
      ratio: "9/16",
      alt: "Fisheye frame of a grinning man in a burgundy ARTTEESHOW. sweatshirt running down museum steps, a guard behind him, with the title IT'S A STEAL.",
    },
    watchUrl: "https://www.instagram.com/art_tee_show/reel/DgS9wySI0cu/",
    platform: "Instagram",
    durationLabel: "9:16",
    orientation: "vertical",
    uploadDate: "2026-11-28",
    category: "commercial",
    status: "released",
  },
  {
    id: "de-tha-dol-community-film",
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
    uploadDate: "2026-11-13",
    project: "de-tha-dol",
    category: "short-film",
    status: "released",
  },
];

export interface MotionSeries {
  id: SeriesId;
  title: string;
  description: string;
  /** Portfolio project the series belongs to. */
  project: string;
  keyVisual: MotionPoster;
}

/** Campaign collections: grouped releases, not fictional television series. */
export const MOTION_SERIES: MotionSeries[] = [
  {
    id: "heavy-duty-series",
    title: "The Heavy Duty Series.",
    description:
      "The reels that carried the Heavy Duty Remaster, from the first squad of archetypes to the final remaster, The Surgeon: one character per colourway, released drop by drop.",
    project: "heavy-duty-remaster",
    keyVisual: {
      src: atsHero,
      alt: "Model in a white Heavy Duty tee with a black heart print, leaning on a painted van lettered HEAVY DUTY",
      ratio: "16/9",
    },
  },
  {
    id: "osaka-six-series",
    title: "The Ōsaka Six Series.",
    description:
      "One reel for each of the six ŌSAKA SIX designs, built around Kazuhiro Miyagawa's collage artworks and released in sequence in January and February 2026.",
    project: "osaka-six",
    keyVisual: {
      src: atsRack,
      alt: "The six Ōsaka Six collage tees hanging on a rail in a street-facing shop window",
      ratio: "1024/571",
    },
  },
];

const reel = (
  id: string,
  shortcode: string,
  title: string,
  description: string,
  uploadDate: string,
  series: SeriesId,
  category: MotionCategory = "reel",
  account = "art_tee_show"
): PortfolioFilm => ({
  id,
  title,
  description,
  watchUrl: `https://www.instagram.com/${account}/reel/${shortcode}/`,
  platform: account === "art_tee_show" ? "Instagram" : `Instagram (@${account})`,
  durationLabel: "9:16",
  orientation: "vertical",
  uploadDate,
  project: series === "heavy-duty-series" ? "heavy-duty-remaster" : "osaka-six",
  category,
  status: "released",
  series,
});

/** Verified from each reel's own public post (caption and date). */
MOTION_FILMS.push(
  reel("heavy-duty-squad", "DRphCMwEoRK", "The Heavy Duty squad", "Five archetypes, one mission: the squad introduced.", "2025-11-29", "heavy-duty-series"),
  reel("heavy-duty-operation", "DVTE1oGiB5P", "The operation is complete", "The remaster arrives: an eight-piece spectrum in 260GSM, and a new member of the squad.", "2026-02-28", "heavy-duty-series"),
  reel("heavy-duty-the-ghost", "DVddQgTCKV_", "The Ghost", "“You can't abandon someone who was never fully there.”", "2026-03-04", "heavy-duty-series"),
  reel("heavy-duty-the-concrete", "DVqUtejiJQe", "The Concrete", "Heather Grey: numb, stoic, immovable.", "2026-03-09", "heavy-duty-series"),
  reel("heavy-duty-the-idol", "DV0m8ITiG5n", "The Idol", "“Plastic hearts break too. They just don't bleed.”", "2026-03-13", "heavy-duty-series"),
  reel("heavy-duty-the-carrier", "DWEEraliMg2", "The Carrier", "Nobody volunteers for the desert crossing.", "2026-03-19", "heavy-duty-series"),
  reel("heavy-duty-the-novelty", "DWi2fK5iH5G", "The Novelty", "The sixth remaster, Cardinal Red: “The excitement wore off. He didn't.”", "2026-03-31", "heavy-duty-series"),
  reel("heavy-duty-the-novelty-2", "DXCiTPOiGja", "The Novelty", "“They only loved you when you were new.”", "2026-04-12", "heavy-duty-series"),
  reel("heavy-duty-heart-of-gold", "DXbhpngiJaT", "The Heart of Gold", "The penultimate remaster.", "2026-04-22", "heavy-duty-series"),
  reel("heavy-duty-heart-of-gold-2", "DX4wjr2obdw", "The Heart of Gold", "“Not paper. Not performance. Just weight.” Filmed in the Outer Hebrides.", "2026-05-03", "heavy-duty-series"),
  reel("heavy-duty-the-surgeon", "DZil3HDImb0", "The Surgeon", "“She goes first because she always went last.”", "2026-06-13", "heavy-duty-series"),
  reel("heavy-duty-final-remaster", "DZrrqApIoVg", "The final remaster", "Where the Heavy Duty series closes.", "2026-06-17", "heavy-duty-series"),
  reel("heavy-duty-impossible-fashion", "DZ-gF-8oy-i", "Heavy Duty, as impossible fashion", "A beating anatomical heart on a brutalist runway: an entry for the yes& creator challenge.", "2026-06-24", "heavy-duty-series", "experiment"),
  reel("osaka-six-001", "DTi_GQmiPHc", "Signal detected: 001", "First contact with Ōsaka: the collection is announced.", "2026-01-15", "osaka-six-series"),
  reel("osaka-six-002-the-baroque", "DTvsRKliP6V", "002: The Baroque", "High culture meets street culture in the opera house.", "2026-01-20", "osaka-six-series"),
  reel("osaka-six-003-construct", "DUGp0RPiOTs", "003: Construct", "Identity as a fragment; the only freedom is redaction.", "2026-01-29", "osaka-six-series"),
  reel("osaka-six-003-construct-teaser", "DUMHP16jva3", "Visualizing the Construct", "The teaser for Drop 003, made for the Higgsfield Cinema Studio Challenge.", "2026-01-31", "osaka-six-series", "experiment", "_laurentb"),
  reel("osaka-six-004-flora-mortis", "DUamJrYCMju", "004: Flora Mortis", "“Gravity is optional”: a study in anti-gravity.", "2026-02-06", "osaka-six-series"),
  reel("osaka-six-005-erased", "DUoNANKjc0t", "005: Erased", "“She was numbered. Barcoded. Erased. She's still here.”", "2026-02-11", "osaka-six-series"),
  reel("osaka-six-006-remains", "DU5XDYOCI0A", "006: Remains", "The final design, made from what was left in the artist's studio.", "2026-02-18", "osaka-six-series")
);

export function getFilm(id: string): PortfolioFilm {
  const film = MOTION_FILMS.find((f) => f.id === id);
  if (!film) throw new Error(`Unknown film: ${id}`);
  return film;
}

/** Long-form date for display, e.g. "2 October 2026". */
export function formatFilmDate(iso?: string): string | undefined {
  if (!iso) return undefined;
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}
