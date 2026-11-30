export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType: "website" | "article";
  ogImage: string;
  ogImageAlt: string;
  jsonLd: Record<string, unknown>;
}

export const SITE_URL = "https://ahebrides.co.uk";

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
    name: "Laurent B.",
    jobTitle: "Creative Director",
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

export function getRouteSeoMeta(pathname: string): RouteSeoMeta {
  const normalized = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return ROUTE_SEO_LIST.find((route) => route.path === normalized) ?? NOT_FOUND_SEO;
}
