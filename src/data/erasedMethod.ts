/**
 * HOW ERASED WAS MADE.: the five production cards published with the ERASED
 * release, in their original order. Shared by /services (AI Solutions), the
 * homepage service card and THE INDEX. Each card is shown whole: never cropped.
 */
import type { PortfolioImage } from "./portfolio";
import artwork from "@/assets/portfolio/erased/method/card-1-the-artwork.jpg";
import artworkSm from "@/assets/portfolio/erased/method/card-1-the-artwork-sm.jpg";
import script from "@/assets/portfolio/erased/method/card-2-the-script.jpg";
import scriptSm from "@/assets/portfolio/erased/method/card-2-the-script-sm.jpg";
import cast from "@/assets/portfolio/erased/method/card-3-the-cast.jpg";
import castSm from "@/assets/portfolio/erased/method/card-3-the-cast-sm.jpg";
import locations from "@/assets/portfolio/erased/method/card-4-the-locations.jpg";
import locationsSm from "@/assets/portfolio/erased/method/card-4-the-locations-sm.jpg";
import film from "@/assets/portfolio/erased/method/card-5-the-short-film.jpg";
import filmSm from "@/assets/portfolio/erased/method/card-5-the-short-film-sm.jpg";

export type ErasedMethodStep = "the-artwork" | "the-script" | "the-cast" | "the-locations" | "the-short-film";

export interface ErasedMethodCard extends PortfolioImage {
  id: ErasedMethodStep;
  number: string;
  title: string;
  /** What the step does in the production system. */
  summary: string;
}

const card = (src: string, srcSmall: string) => ({ src, srcSmall, width: 1080, smallWidth: 540, ratio: "4/5" });

export const ERASED_METHOD: ErasedMethodCard[] = [
  {
    id: "the-artwork",
    number: "01",
    title: "The Artwork",
    ...card(artwork, artworkSm),
    alt: "How ERASED was made, card one, the artwork: Kazu's collage portrait beside the Jujube Red sweatshirt, shown back and front",
    caption: "01 · The Artwork",
    summary: "Kazu's original collage, reproduced exactly, and the garment it became. Everything else is built around it.",
  },
  {
    id: "the-script",
    number: "02",
    title: "The Script",
    ...card(script, scriptSm),
    alt: "How ERASED was made, card two, the script: a prompt excerpt for scene three, the street and the stairwell, timed shot by shot to the tenth of a second, with the audio cue",
    caption: "02 · The Script",
    summary: "Each scene written as a timed shot description: lens, distance, action to the tenth of a second, and the sound.",
  },
  {
    id: "the-cast",
    number: "03",
    title: "The Cast",
    ...card(cast, castSm),
    alt: "How ERASED was made, card three, the cast: thirteen-view character sheets for Him in Jujube Red, Her in Blackish Green and the Drummer in Snow-Washed Black",
    caption: "03 · The Cast",
    summary: "Thirteen-view character sheets for each figure, so every face, outfit and object is decided before the first frame.",
  },
  {
    id: "the-locations",
    number: "04",
    title: "The Locations",
    ...card(locations, locationsSm),
    alt: "How ERASED was made, card four, the locations: the platform look reference and three empty location plates for the carriage, the backstreet and the basement",
    caption: "04 · The Locations",
    summary: "One look reference and empty location plates, so every scene happens somewhere that already exists.",
  },
  {
    id: "the-short-film",
    number: "05",
    title: "The Short Film",
    ...card(film, filmSm),
    alt: "How ERASED was made, card five, the short film: the figure in the Jujube Red sweatshirt on a black and white station platform as a train passes, with the film's credits",
    caption: "05 · The Short Film",
    summary: "Four scenes, one location each, assembled into the released film. Sound on.",
  },
];

export const erasedMethodCard = (id: ErasedMethodStep) => ERASED_METHOD.find((c) => c.id === id)!;
