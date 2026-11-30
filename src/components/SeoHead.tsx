import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getRouteSeoMeta } from "@/lib/seo";

function upsertMeta(attrName: "name" | "property", attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

const SeoHead = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteSeoMeta(pathname);
    document.title = meta.title;

    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "robots", meta.robots);
    upsertMeta("property", "og:type", meta.ogType);
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", meta.canonical);
    upsertMeta("property", "og:image", meta.ogImage);
    upsertMeta("property", "og:image:alt", meta.ogImageAlt);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", meta.ogImage);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", meta.canonical);

    let ldScript = document.querySelector('script[data-seo-jsonld="true"]') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement("script");
      ldScript.setAttribute("type", "application/ld+json");
      ldScript.setAttribute("data-seo-jsonld", "true");
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(meta.jsonLd);
  }, [pathname]);

  return null;
};

export default SeoHead;
