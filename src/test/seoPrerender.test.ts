import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { ROUTE_SEO_LIST, getRouteSeoMeta } from "../lib/seo";

const distDir = path.resolve(__dirname, "../../dist");

describe("SEO, Prerendering & Crawlability", () => {
  it("contains zero em dashes in SEO metadata", () => {
    for (const route of ROUTE_SEO_LIST) {
      expect(route.title).not.toContain("—");
      expect(route.description).not.toContain("—");
      expect(JSON.stringify(route.jsonLd)).not.toContain("—");
    }
  });

  it("generates prerendered HTML for all indexable routes and 404", () => {
    expect(fs.existsSync(path.join(distDir, "index.html"))).toBe(true);
    expect(fs.existsSync(path.join(distDir, "case-study/artteeshow/index.html"))).toBe(true);
    expect(fs.existsSync(path.join(distDir, "case-study/de-tha-dol/index.html"))).toBe(true);
    expect(fs.existsSync(path.join(distDir, "404.html"))).toBe(true);
  });

  it("exposes full semantic HTML and metadata for /case-study/de-tha-dol without JS", () => {
    const html = fs.readFileSync(path.join(distDir, "case-study/de-tha-dol/index.html"), "utf-8");
    const meta = getRouteSeoMeta("/case-study/de-tha-dol");

    expect(html).toContain(`<title>${meta.title.replace(/&/g, "&amp;")}</title>`);
    expect(html).toContain(`<link rel="canonical" href="${meta.canonical}" />`);
    expect(html).toContain('<meta name="robots" content="index, follow" />');
    expect(html).toContain('<script type="application/ld+json" data-seo-jsonld="true">');
    expect(html).toContain("DÈ THA DOL?");
    expect(html).toContain("From a T-Shirt to a Conversation.");
    expect(html).toContain("01 · The Origin");
    expect(html).toContain("05 · The Motion Campaign");
    expect(html).toContain("08 · The Studio");
    expect(html).toContain('href="/case-study/artteeshow"');
    expect(html).toContain('href="https://artteeshow.com/pages/de-tha-dol"');
  });

  it("exposes full semantic HTML and metadata for /case-study/artteeshow without JS", () => {
    const html = fs.readFileSync(path.join(distDir, "case-study/artteeshow/index.html"), "utf-8");
    const meta = getRouteSeoMeta("/case-study/artteeshow");

    expect(html).toContain(`<title>${meta.title.replace(/&/g, "&amp;")}</title>`);
    expect(html).toContain(`<link rel="canonical" href="${meta.canonical}" />`);
    expect(html).toContain("ARTTEESHOW.");
    expect(html).toContain("CREATIVE<br/>MANIFESTO.");
    expect(html).toContain('href="/case-study/de-tha-dol"');
  });

  it("marks 404.html as noindex, nofollow", () => {
    const html = fs.readFileSync(path.join(distDir, "404.html"), "utf-8");
    expect(html).toContain('<meta name="robots" content="noindex, nofollow" />');
    expect(html).toContain("NOT FOUND.");
  });

  it("generates sitemap.xml containing all canonical indexable routes", () => {
    const sitemap = fs.readFileSync(path.join(distDir, "sitemap.xml"), "utf-8");
    for (const route of ROUTE_SEO_LIST) {
      expect(sitemap).toContain(`<loc>${route.canonical}</loc>`);
    }
  });

  it("ships robots.txt with selective AI crawler policy and sitemap reference", () => {
    const robots = fs.readFileSync(path.join(distDir, "robots.txt"), "utf-8");
    expect(robots).toContain("User-agent: Googlebot");
    expect(robots).toContain("User-agent: OAI-SearchBot");
    expect(robots).toContain("User-agent: PerplexityBot");
    expect(robots).toContain("User-agent: GPTBot\nDisallow: /");
    expect(robots).toContain("Sitemap: https://ahebrides.co.uk/sitemap.xml");
  });
});
