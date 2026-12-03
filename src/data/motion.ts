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

export interface PortfolioFilm {
  /** Stable identifier, used by portfolio projects to reference the film. */
  id: string;
  title: string;
  description: string;
  poster: MotionPoster;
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
