export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType: "website" | "article" | "profile";
  ogImage: string;
  ogImageAlt: string;
  jsonLd: Record<string, unknown>;
}

import { PUBLISHED_PROJECTS, STATUS_LABEL } from "@/data/portfolio";
import { MOTION_FILMS } from "@/data/motion";
import { SERVICES } from "@/data/services";
import { ARCHIVE_ENTITIES } from "@/data/creativeIndex";

export const SITE_URL = "https://ahebrides.co.uk";

const PERSON_ID = `${SITE_URL}/about#laurent`;

const ORGANIZATION_SCHEMA = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "A.HEBRIDES.",
  alternateName: "A. Hebrides",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
  email: "laurent@ahebrides.co.uk",
  description:
    "Independent AI-powered creative studio based in Stornoway, Outer Hebrides, Scotland, specialising in AI filmmaking, creative direction, fashion campaigns, brand identity, and Shopify experiences.",
  founder: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Laurent B.",
    jobTitle: "Creative Director",
    url: `${SITE_URL}/about`,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Stornoway",
    addressRegion: "Outer Hebrides, Scotland",
    addressCountry: "GB",
  },
  areaServed: [
    { "@type": "Place", name: "Outer Hebrides" },
    { "@type": "Country", name: "Scotland" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Place", name: "International" },
  ],
  knowsAbout: [
    "AI Filmmaking",
    "Creative Direction",
    "Fashion Campaign Production",
    "Brand Identity",
    "Shopify E-Commerce Development",
    "AI-Assisted Advertising",
  ],
  sameAs: [
    "https://instagram.com/art_tee_show",
    "https://x.com/artteeshow",
    "https://www.linkedin.com/in/laurent-artteeshow/",
    "https://artteeshow.com",
  ],
  owns: {
    "@type": "Organization",
    "@id": "https://artteeshow.com/#organization",
    name: "ARTTEESHOW.",
    url: "https://artteeshow.com",
    description:
      "Wearable-art and artist-collaboration label founded by Laurent B. in the Outer Hebrides, serving as an ongoing creative laboratory for A.HEBRIDES.",
  },
};

/**
 * First-party entity profile for Laurent B. Only confirmed, publicly appropriate
 * facts: no birth date, no residential address, no unverified credentials.
 * Brand social accounts (Instagram, X) belong to ARTTEESHOW., not to the person.
 */
const PERSON_SCHEMA = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Laurent B.",
  givenName: "Laurent",
  jobTitle: "Founder & Creative Director",
  description:
    "French-born creative director, AI filmmaker and independent entrepreneur based in Stornoway, Outer Hebrides, Scotland. Founder of A.HEBRIDES. and ARTTEESHOW., after around 25 years in hospitality, including management.",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/media/laurent-b-portrait.jpg`,
  birthPlace: { "@type": "Country", name: "France" },
  homeLocation: {
    "@type": "Place",
    name: "Stornoway, Isle of Lewis, Outer Hebrides, Scotland",
  },
  worksFor: { "@id": `${SITE_URL}/#organization` },
  founder: [
    { "@id": `${SITE_URL}/#organization` },
    { "@id": "https://artteeshow.com/#organization" },
  ],
  knowsAbout: [
    "Creative Direction",
    "AI Filmmaking",
    "Cinematic Advertising",
    "Fashion Campaign Production",
    "Brand Development",
    "Shopify E-Commerce",
    "Hospitality Management",
  ],
  sameAs: ["https://www.linkedin.com/in/laurent-artteeshow/"],
};

const ARTTEESHOW_ORG = {
  "@type": "Organization",
  "@id": "https://artteeshow.com/#organization",
  name: "ARTTEESHOW.",
  url: "https://artteeshow.com",
  founder: { "@id": PERSON_ID },
  sameAs: ["https://instagram.com/art_tee_show", "https://x.com/artteeshow"],
};

function projectCreativeWork(project: (typeof PUBLISHED_PROJECTS)[number]) {
  const url = `${SITE_URL}/portfolio#${project.slug}`;
  const artists = (project.credits ?? []).filter((c) => c.role === "Original artwork");
  const work: Record<string, unknown> = {
    "@type": "CreativeWork",
    "@id": url,
    name: project.title,
    url,
    description: project.intro,
    genre: project.discipline.split(" · "),
    creativeWorkStatus: STATUS_LABEL[project.status],
    creator: { "@id": `${SITE_URL}/#organization` },
    director: { "@id": PERSON_ID },
  };
  if (project.context?.startsWith("ARTTEESHOW.")) {
    work.sourceOrganization = { "@id": "https://artteeshow.com/#organization" };
  }
  if (artists.length) {
    work.contributor = artists.map((a) => ({
      "@type": "Person",
      name: a.name,
      ...(a.url ? { url: a.url } : {}),
      roleName: "Original artwork",
    }));
  }
  if (project.heroImage?.publicPath) {
    work.image = `${SITE_URL}${project.heroImage.publicPath}`;
  }
  if (project.caseStudy) {
    work.subjectOf = { "@type": "Article", url: `${SITE_URL}${project.caseStudy.href}` };
  }
  // Every verified film belonging to the project, from the motion catalogue.
  const films = MOTION_FILMS.filter((f) => f.project === project.slug && f.poster?.publicPath);
  const videos = films.map((film) => ({
    "@type": "VideoObject",
    name: film.title,
    description: film.description,
    thumbnailUrl: `${SITE_URL}${film.poster?.publicPath}`,
    url: film.watchUrl,
    ...(film.duration ? { duration: film.duration } : {}),
    ...(film.uploadDate ? { uploadDate: film.uploadDate } : {}),
    creator: { "@id": `${SITE_URL}/#organization` },
  }));
  if (videos.length) work.video = videos.length === 1 ? videos[0] : videos;
  return work;
}

const ABOUT_ROUTE: RouteSeoMeta = {
  path: "/about",
  title: "About Laurent B. | Founder, Creative Director & AI Filmmaker | A.HEBRIDES.",
  description:
    "Laurent B. is a French-born creative director and AI filmmaker based in Stornoway, Outer Hebrides. After 25 years in hospitality, he founded ARTTEESHOW. and the independent creative studio A.HEBRIDES.",
  canonical: `${SITE_URL}/about`,
  robots: "index, follow",
  ogType: "profile",
  ogImage: `${SITE_URL}/og/about.jpg`,
  ogImageAlt: "Laurent B., founder and creative director of A.HEBRIDES.",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_SCHEMA,
      PERSON_SCHEMA,
      ARTTEESHOW_ORG,
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: "About Laurent B. | A.HEBRIDES.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
        primaryImageOfPage: `${SITE_URL}/media/laurent-b-portrait.jpg`,
        inLanguage: "en-GB",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
        ],
      },
    ],
  },
};

const PORTFOLIO_ROUTE: RouteSeoMeta = {
  path: "/portfolio",
  title: "Portfolio | AI Filmmaking, Fashion Campaigns & Creative Direction | A.HEBRIDES.",
  description:
    "Selected works from A.HEBRIDES.: the AILLEURS. fashion film with artist Miloo, cinematic fashion campaigns, a Gaelic community film and original series in development, directed by Laurent B.",
  canonical: `${SITE_URL}/portfolio`,
  robots: "index, follow",
  ogType: "website",
  ogImage: `${SITE_URL}/og/portfolio.jpg`,
  ogImageAlt: "The six Ōsaka Six collage tees by ARTTEESHOW. hanging in a shop window",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_SCHEMA,
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/portfolio#webpage`,
        url: `${SITE_URL}/portfolio`,
        name: "Selected Works | A.HEBRIDES.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-GB",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: PUBLISHED_PROJECTS.length,
          itemListElement: PUBLISHED_PROJECTS.map((project, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: projectCreativeWork(project),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE_URL}/portfolio` },
        ],
      },
    ],
  },
};

const SERVICES_ROUTE: RouteSeoMeta = {
  path: "/services",
  title: "Services | Film, Brand, Digital & AI | A.HEBRIDES.",
  description:
    "Film and creative production, brand and art direction, digital experiences and practical AI solutions from A.HEBRIDES., shown through real released work and live websites.",
  canonical: `${SITE_URL}/services`,
  robots: "index, follow",
  ogType: "website",
  ogImage: `${SITE_URL}/og/services.jpg`,
  ogImageAlt: "ARTTEESHOW. Heavy Duty campaign by A.HEBRIDES.",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...ORGANIZATION_SCHEMA,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "A.HEBRIDES. services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `${SITE_URL}/services#${service.id}`,
              name: service.title,
              description: service.proposition,
              serviceType: service.deliverables,
              url: `${SITE_URL}/services#${service.id}`,
              provider: { "@id": `${SITE_URL}/#organization` },
            },
          })),
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/services#webpage`,
        url: `${SITE_URL}/services`,
        name: "Services | A.HEBRIDES.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-GB",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        ],
      },
    ],
  },
};

/**
 * MOTION. is published "in construction": reachable through the site
 * navigation and prerendered, but noindex and kept out of the sitemap until
 * the archive is ready (see isIndexable and scripts/prerender.mjs).
 */
const MOTION_ROUTE: RouteSeoMeta = {
  path: "/motion",
  title: "Motion | Films, Campaigns & Lookbooks | A.HEBRIDES.",
  description:
    "The A.HEBRIDES. screening archive: fashion films, short films, commercial campaigns and lookbooks directed by Laurent B. Currently in construction.",
  canonical: `${SITE_URL}/motion`,
  robots: "noindex, follow",
  ogType: "website",
  ogImage: `${SITE_URL}/og/portfolio.jpg`,
  ogImageAlt: "A.HEBRIDES. Motion archive",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [ORGANIZATION_SCHEMA],
  },
};

/** THE INDEX.: the interactive creative archive. */
const THE_INDEX_ROUTE: RouteSeoMeta = {
  path: "/the-index",
  title: "THE INDEX. | Creative Archive | A.HEBRIDES.",
  description:
    "THE INDEX.: an evolving archive of films, artworks, campaigns, characters, environments and ideas by A.HEBRIDES. Explore the connections behind the work.",
  canonical: `${SITE_URL}/the-index`,
  robots: "index, follow",
  ogType: "website",
  ogImage: `${SITE_URL}/og/the-index.jpg`,
  ogImageAlt: "THE INDEX. by A.HEBRIDES.: the creative archive, with the studio at the centre and the projects around it",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_SCHEMA,
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/the-index#archive`,
        url: `${SITE_URL}/the-index`,
        name: "THE INDEX.",
        description: "An evolving archive of films, artworks, campaigns, characters, environments and ideas by A.HEBRIDES.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": ORGANIZATION_SCHEMA["@id"] },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: ARCHIVE_ENTITIES.filter((e) => e.type !== "studio").length,
          itemListElement: ARCHIVE_ENTITIES.filter((e) => e.type !== "studio" && e.href).map((e, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: e.title,
            url: `${SITE_URL}${e.href}`,
          })),
        },
      },
    ],
  },
};

export const ROUTE_SEO_LIST: RouteSeoMeta[] = [
  {
    path: "/",
    title: "A.HEBRIDES. | AI Creative Studio & Filmmaking, Outer Hebrides, Scotland",
    description:
      "Independent AI-powered creative studio in Stornoway, Outer Hebrides, Scotland. Specialising in AI filmmaking, creative direction, fashion campaigns, brand identity, and Shopify experiences.",
    canonical: `${SITE_URL}/`,
    robots: "index, follow",
    ogType: "website",
    ogImage: `${SITE_URL}/og/ahebrides-home.jpg`,
    ogImageAlt: "Luskentyre Beach, Outer Hebrides, Scotland | A.HEBRIDES.",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ORGANIZATION_SCHEMA,
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "A.HEBRIDES.",
          url: SITE_URL,
          publisher: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en-GB",
        },
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: "A.HEBRIDES. | AI Creative Studio & Filmmaking, Outer Hebrides, Scotland",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en-GB",
        },
      ],
    },
  },
  ABOUT_ROUTE,
  PORTFOLIO_ROUTE,
  SERVICES_ROUTE,
  MOTION_ROUTE,
  THE_INDEX_ROUTE,
  {
    path: "/case-study/artteeshow",
    title: "ARTTEESHOW. Case Study 001 | Fashion Brand & Shopify Creative Direction | A.HEBRIDES.",
    description:
      "How A.HEBRIDES. built ARTTEESHOW., a story-first wearable art studio in the Outer Hebrides combining AI campaign production, creative direction, packaging, and Shopify e-commerce.",
    canonical: `${SITE_URL}/case-study/artteeshow`,
    robots: "index, follow",
    ogType: "article",
    ogImage: `${SITE_URL}/og/case-study-artteeshow.jpg`,
    ogImageAlt: "ARTTEESHOW. Heavy Duty campaign hero visual",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ORGANIZATION_SCHEMA,
        {
          "@type": "Article",
          "@id": `${SITE_URL}/case-study/artteeshow#article`,
          headline: "ARTTEESHOW.: Building Original Worlds Through Fashion, Film and AI",
          description:
            "Case Study 001: Building a story-first wearable art brand and Shopify e-commerce experience from the Outer Hebrides using AI-assisted creative production.",
          url: `${SITE_URL}/case-study/artteeshow`,
          mainEntityOfPage: `${SITE_URL}/case-study/artteeshow`,
          image: `${SITE_URL}/og/case-study-artteeshow.jpg`,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          about: { "@id": "https://artteeshow.com/#organization" },
          inLanguage: "en-GB",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Case Study 001: ARTTEESHOW.",
              item: `${SITE_URL}/case-study/artteeshow`,
            },
          ],
        },
      ],
    },
  },
  {
    path: "/case-study/de-tha-dol",
    title: "Dè Tha Dol? Case Study 002 | Cultural Storytelling, Shopify & Motion Design | A.HEBRIDES.",
    description:
      "From a T-shirt to a conversation: how A.HEBRIDES. directed ARTTEESHOW.'s best-selling Dè Tha Dol? design across three AI development experiments, Shopify Liquid, and four motion design passes.",
    canonical: `${SITE_URL}/case-study/de-tha-dol`,
    robots: "index, follow",
    ogType: "article",
    ogImage: `${SITE_URL}/og/case-study-de-tha-dol.jpg`,
    ogImageAlt: "Dè Tha Dol? Case Study 002 campaign hero visual",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ORGANIZATION_SCHEMA,
        {
          "@type": "Article",
          "@id": `${SITE_URL}/case-study/de-tha-dol#article`,
          headline: "Dè Tha Dol?: From a T-Shirt to a Conversation",
          description:
            "Case Study 002: Turning ARTTEESHOW.'s best-selling Scottish Gaelic T-shirt design into a participatory cultural campaign through Claude Code, Google Antigravity, Lovable, Shopify Liquid, and motion design.",
          url: `${SITE_URL}/case-study/de-tha-dol`,
          mainEntityOfPage: `${SITE_URL}/case-study/de-tha-dol`,
          image: `${SITE_URL}/og/case-study-de-tha-dol.jpg`,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          about: {
            "@type": "CreativeWork",
            name: "Dè Tha Dol? Campaign",
            url: "https://artteeshow.com/pages/de-tha-dol",
            creator: { "@id": `${SITE_URL}/#organization` },
          },
          inLanguage: "en-GB",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Case Study 002: Dè Tha Dol?",
              item: `${SITE_URL}/case-study/de-tha-dol`,
            },
          ],
        },
      ],
    },
  },
];

export const NOT_FOUND_SEO: RouteSeoMeta = {
  path: "/404",
  title: "Page Not Found | A.HEBRIDES.",
  description: "The requested page could not be found on A.HEBRIDES.",
  canonical: `${SITE_URL}/`,
  robots: "noindex, nofollow",
  ogType: "website",
  ogImage: `${SITE_URL}/og/ahebrides-home.jpg`,
  ogImageAlt: "A.HEBRIDES.",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [ORGANIZATION_SCHEMA],
  },
};

/** Routes listed in the sitemap: everything prerendered except noindex pages. */
export const isIndexable = (route: RouteSeoMeta) => !/noindex/i.test(route.robots);

export function getRouteSeoMeta(pathname: string): RouteSeoMeta {
  const normalized = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return ROUTE_SEO_LIST.find((route) => route.path === normalized) ?? NOT_FOUND_SEO;
}
