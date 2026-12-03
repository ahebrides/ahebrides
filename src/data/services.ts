/**
 * Services: the single record of what A.HEBRIDES. offers.
 *
 * Used by the homepage Services section, the /services page, the navigation
 * registry, structured data and the enquiry form. Every visual is real work
 * already published in the portfolio, a real screenshot of a working
 * interface, or a real process artefact. Released work and projects in
 * development are labelled as such.
 */

import { PUBLISHED_PROJECTS, type EnquiryInterest, type PortfolioImage } from "./portfolio";
import { getFilm } from "./motion";
import atsHero from "@/assets/ats-hero.jpg";
import atsRack from "@/assets/ats-rack.jpg";
import atsPack2 from "@/assets/ats-pack-2.jpg";
import storefrontCarmine from "@/assets/services/storefront-ailleurs-carmine.jpg";
import storefrontCarmineSm from "@/assets/services/storefront-ailleurs-carmine-sm.jpg";
import storefrontLanding from "@/assets/services/storefront-ailleurs-landing.jpg";
import storefrontLandingSm from "@/assets/services/storefront-ailleurs-landing-sm.jpg";
import storefrontErasedMobile from "@/assets/services/storefront-erased-mobile.jpg";
import storefrontErasedMobileSm from "@/assets/services/storefront-erased-mobile-sm.jpg";
import storefrontErased from "@/assets/services/storefront-erased-launch.jpg";
import storefrontErasedSm from "@/assets/services/storefront-erased-launch-sm.jpg";
import storefrontPrelaunch from "@/assets/services/storefront-ailleurs-prelaunch-mobile.jpg";
import storefrontPrelaunchSm from "@/assets/services/storefront-ailleurs-prelaunch-mobile-sm.jpg";
import { ERASED_METHOD, erasedMethodCard } from "./erasedMethod";

export type ServiceId = "creative-production" | "brand-art-direction" | "digital-experiences" | "ai-solutions";

export interface ServiceVisual extends PortfolioImage {
  /** Plain-language label for what the visual is (released work, screenshot, prototype...). */
  label: string;
}

export interface Service {
  id: ServiceId;
  number: string;
  title: string;
  /** One-line proposition. */
  proposition: string;
  /** Short description for the homepage and navigation. */
  summary: string;
  deliverables: string[];
  value: string;
  /** Lead visual, also used by the menu preview (and the homepage card unless `homeVisuals` is set). */
  visual: ServiceVisual;
  /**
   * Homepage card media when it should differ from the lead visual. One image
   * fills the card; two or more are shown whole, side by side, never cropped.
   */
  homeVisuals?: ServiceVisual[];
  /** Step-by-step process breakdown shown on /services in place of the lead visual. */
  breakdown?: { title: string; subtitle: string; steps: ServiceVisual[] };
  /** Supporting visuals. */
  gallery: ServiceVisual[];
  /** Relevant work. `status` is shown so released and in-development work are never confused. */
  work: { label: string; href: string; status: string }[];
  /** Honest note about what can and cannot be demonstrated. */
  note?: string;
  interest: EnquiryInterest;
  cta: string;
  /** Older homepage service anchors, kept working on this service's homepage card. */
  legacyAnchors: string[];
}

const project = (slug: string) => PUBLISHED_PROJECTS.find((p) => p.slug === slug)!;
const hero = (slug: string) => project(slug).heroImage!;

const erasedFilm = getFilm("erased-short-film");
const stealFilm = getFilm("its-a-steal");
const dtdFilm = getFilm("de-tha-dol-community-film");

export const SERVICES: Service[] = [
  {
    id: "creative-production",
    number: "01",
    title: "Film & Creative Production",
    proposition: "Cinematic films and campaigns for products, brands and artists, made with AI-assisted production and directed for believability.",
    summary: "Fashion films, cinematic adverts, motion lookbooks and original narrative work.",
    deliverables: [
      "AI-assisted filmmaking",
      "Cinematic advertisements",
      "Fashion films",
      "Short-form commercial campaigns",
      "Motion lookbooks",
      "Social content production",
      "Original narrative development",
      "Creative collaboration with filmmakers and directors",
    ],
    value:
      "One production can carry a launch: the main film, cut-downs for social, a lookbook and stills, all with the same characters, locations and grade, without the logistics of a location shoot.",
    visual: { ...hero("ailleurs"), label: "Released · AILLEURS. fashion film campaign" },
    gallery: [
      { ...erasedFilm.poster!, label: "Released · ERASED. The short film" },
      { ...stealFilm.poster!, label: "Released · IT'S A STEAL. Black Friday film" },
      { ...dtdFilm.poster!, label: "Released · Dè Tha Dol? community film" },
      { ...hero("the-counter"), label: "In development · THE COUNTER. original series" },
    ],
    work: [
      { label: "AILLEURS.", href: "/portfolio#ailleurs", status: "Released" },
      { label: "ERASED", href: "/portfolio#erased", status: "Released" },
      { label: "IT'S A STEAL.", href: "/motion#its-a-steal", status: "Released" },
      { label: "Dè Tha Dol?", href: "/portfolio#de-tha-dol", status: "Released" },
      { label: "THE COUNTER.", href: "/portfolio#the-counter", status: "In development" },
      { label: "The Motion archive", href: "/motion", status: "In construction" },
    ],
    interest: "film",
    cta: "Discuss a film",
    legacyAnchors: ["service-campaign-production", "service-content-creation"],
  },
  {
    id: "brand-art-direction",
    number: "02",
    title: "Brand & Art Direction",
    proposition: "A consistent visual world for a brand, a collection or an artist collaboration, from identity to editorial campaign.",
    summary: "Identity, editorial imagery, product visualisation and artist-led campaigns.",
    deliverables: [
      "Brand visual identity",
      "Editorial photography",
      "Product visualisation",
      "Creative campaign concepts",
      "Artist-led collaborations",
      "Consistent character and wardrobe development",
      "Virtual brand ambassadors and AI-generated campaign characters",
    ],
    value:
      "A brand that looks like itself everywhere: one visual language across product pages, campaigns, packaging and social, so every new release adds to the same story instead of starting again.",
    visual: {
      src: atsHero,
      alt: "Model in a white Heavy Duty tee with a black heart print, leaning on a painted van lettered HEAVY DUTY",
      ratio: "16/9",
      label: "AI-assisted campaign · Heavy Duty Remaster",
    },
    gallery: [
      {
        src: atsRack,
        alt: "The six Ōsaka Six collage tees hanging on a rail in a street-facing shop window",
        ratio: "1024/571",
        label: "AI-assisted campaign · ŌSAKA SIX, artwork by Kazuhiro Miyagawa",
      },
      { ...project("ailleurs").chapters![0].media![0], label: "Original artwork by Miloo · not AI-generated" },
      { ...project("erased").chapters![1].media![0], label: "AI-assisted campaign · ERASED garment" },
      {
        src: atsPack2,
        alt: "ARTTEESHOW. packaging flat lay with custom card",
        ratio: "824/1024",
        label: "Brand identity · ARTTEESHOW. packaging",
      },
    ],
    work: [
      { label: "Case Study 001: ARTTEESHOW.", href: "/case-study/artteeshow", status: "Case study" },
      { label: "HEAVY DUTY REMASTER", href: "/portfolio#heavy-duty-remaster", status: "Released" },
      { label: "ŌSAKA SIX", href: "/portfolio#osaka-six", status: "Released" },
      { label: "ERASED", href: "/portfolio#erased", status: "Released" },
      { label: "AILLEURS.", href: "/portfolio#ailleurs", status: "Released" },
    ],
    note: "Artists' original artworks are credited and reproduced faithfully; campaign imagery around them is AI-assisted and labelled as such.",
    interest: "brand",
    cta: "Discuss your brand",
    legacyAnchors: ["service-brand-identity", "service-ai-influencer"],
  },
  {
    id: "digital-experiences",
    number: "03",
    title: "Digital Experiences",
    proposition: "Websites and online stores designed as editorial experiences, built to sell and to be explored.",
    summary: "Website design and development, Shopify, and interactive interfaces like this one.",
    deliverables: [
      "Website design and development",
      "Editorial digital experiences",
      "Shopify and e-commerce development",
      "Interactive navigation and interfaces",
      "Product discovery experiences",
      "AI-assisted development workflows",
    ],
    value:
      "A site that carries the brand's story through to the checkout, and that a small team can keep running: structured content, fast pages, and templates that make the next launch easier than the last.",
    visual: {
      src: storefrontCarmine,
      srcSmall: storefrontCarmineSm,
      width: 1600,
      smallWidth: 800,
      alt: "ARTTEESHOW. product page for the AILLEURS. tee in Carmine: lifestyle photograph, limited-edition counter, colour and size options, garment specifications and add to bag",
      ratio: "1600/1003",
      label: "Live website · AILLEURS. product page (Shopify)",
    },
    homeVisuals: [
      {
        src: storefrontLanding,
        srcSmall: storefrontLandingSm,
        width: 1600,
        smallWidth: 800,
        alt: "ARTTEESHOW. AILLEURS. landing page on desktop: the character climbing out of a Paris Métro station beside the AILLEURS title and a Shop the tee button",
        ratio: "1600/1003",
        label: "Live website · AILLEURS. landing page",
        focus: "50% 50%",
      },
    ],
    gallery: [
      {
        src: storefrontErasedMobile,
        srcSmall: storefrontErasedMobileSm,
        width: 780,
        smallWidth: 390,
        alt: "ARTTEESHOW. ERASED sweatshirt product page on a phone: three models in the three colourways, the edition of 25 and the limited-edition counter",
        ratio: "1284/2478",
        label: "Live website · ERASED product page on mobile",
      },
      {
        src: storefrontErased,
        srcSmall: storefrontErasedSm,
        width: 1440,
        smallWidth: 800,
        alt: "ARTTEESHOW. ERASED launch page: full-width campaign image with the ERASED title and a Shop ERASED button",
        ratio: "16/10",
        label: "Live website · ERASED launch page",
      },
      {
        src: storefrontPrelaunch,
        srcSmall: storefrontPrelaunchSm,
        width: 780,
        smallWidth: 390,
        alt: "ARTTEESHOW. AILLEURS. pre-launch page on a phone, before the drop: drop date, countdown and an email notification form",
        ratio: "780/1688",
        label: "Live website · AILLEURS. pre-launch experience on mobile (before the drop)",
      },
    ],
    work: [
      { label: "Case Study 001: ARTTEESHOW.", href: "/case-study/artteeshow", status: "Case study" },
      { label: "Case Study 002: Dè Tha Dol?", href: "/case-study/de-tha-dol", status: "Case study" },
      { label: "This website and its EXPLORE THE STUDIO. menu", href: "/", status: "Live" },
    ],
    note: "The screenshots are of the live ARTTEESHOW. store. The pre-launch page is shown as it looked before the AILLEURS. drop; its countdown is no longer running. The menu you can open at the top of this page is part of the same practice.",
    interest: "web",
    cta: "Discuss a website",
    legacyAnchors: [],
  },
  {
    id: "ai-solutions",
    number: "04",
    title: "AI Solutions & Consultancy",
    proposition: "Practical AI for a real business: where it helps, where it doesn't, and how to put it to work.",
    summary: "Product search, assistant prototypes, workflows and practical integration.",
    deliverables: [
      "Intelligent product search",
      "Custom assistant prototypes",
      "AI-assisted business workflows",
      "Creative production systems",
      "Content automation where appropriate",
      "Practical AI integration and consultancy",
    ],
    value:
      "Clear, honest advice and working prototypes before any commitment, so decisions are made on something you can try rather than on a promise. The ERASED breakdown below shows the kind of structure that brings: artwork, script, cast and locations fixed before a single frame is generated.",
    visual: { ...erasedMethodCard("the-locations"), label: "Creative production system · the ERASED film's look reference and location plates" },
    homeVisuals: [erasedMethodCard("the-cast"), erasedMethodCard("the-locations")].map((c) => ({ ...c, label: c.caption! })),
    breakdown: {
      title: "How ERASED was made.",
      subtitle: "From original artwork to finished film.",
      steps: ERASED_METHOD.map((c) => ({ ...c, label: c.caption! })),
    },
    gallery: [],
    work: [
      { label: "ERASED: how the film was built", href: "/portfolio#erased-film", status: "Released" },
      { label: "Case Study 002: three AI builds", href: "/case-study/de-tha-dol#three-builds", status: "Case study" },
    ],
    note: "Demonstrated publicly: the AI production systems behind the films on this site and AI-assisted development (Case Study 002). Product search and assistant work is offered as prototype engagements; there is no public deployment to show yet.",
    interest: "ai",
    cta: "Discuss an AI project",
    legacyAnchors: [],
  },
];

export const getService = (id: ServiceId) => SERVICES.find((s) => s.id === id)!;
