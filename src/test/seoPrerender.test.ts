import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { ROUTE_SEO_LIST, getRouteSeoMeta, isIndexable } from "../lib/seo";
import { PORTFOLIO_PROJECTS, PUBLISHED_PROJECTS } from "../data/portfolio";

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
    expect(fs.existsSync(path.join(distDir, "case-study/artteeshow.html"))).toBe(true);
    expect(fs.existsSync(path.join(distDir, "case-study/de-tha-dol.html"))).toBe(true);
    expect(fs.existsSync(path.join(distDir, "about.html"))).toBe(true);
    expect(fs.existsSync(path.join(distDir, "portfolio.html"))).toBe(true);
    expect(fs.existsSync(path.join(distDir, "404.html"))).toBe(true);
  });

  it("exposes full semantic HTML and metadata for /case-study/de-tha-dol without JS", () => {
    const html = fs.readFileSync(path.join(distDir, "case-study/de-tha-dol.html"), "utf-8");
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
    const html = fs.readFileSync(path.join(distDir, "case-study/artteeshow.html"), "utf-8");
    const meta = getRouteSeoMeta("/case-study/artteeshow");

    expect(html).toContain(`<title>${meta.title.replace(/&/g, "&amp;")}</title>`);
    expect(html).toContain(`<link rel="canonical" href="${meta.canonical}" />`);
    expect(html).toContain("ARTTEESHOW.");
    expect(html).toContain("CREATIVE<br/>MANIFESTO.");
    expect(html).toContain('href="/case-study/de-tha-dol"');
  });

  it("exposes the full founder story and Person entity for /about without JS", () => {
    const html = fs.readFileSync(path.join(distDir, "about.html"), "utf-8");
    const meta = getRouteSeoMeta("/about");

    expect(html).toContain(`<title>${meta.title.replace(/&/g, "&amp;")}</title>`);
    expect(html).toContain('<link rel="canonical" href="https://ahebrides.co.uk/about" />');
    expect(html).toContain('<meta property="og:image" content="https://ahebrides.co.uk/og/about.jpg" />');
    expect(html).toContain("A different kind of creative journey.");
    expect(html).toContain("Twenty-five years on the other side of the counter.");
    expect(html).toContain("Curiosity came before the technology.");
    expect(html).toContain("Brekky Backpack");
    expect(html).toContain("Art you can wear.");
    expect(html).toContain("From creative experiments to practical solutions.");
    expect(html).toContain("Stories worth telling.");
    expect(html).toContain("Original series · In development");
    expect(html).toContain("Original mini-series · In production");
    expect(html).toContain("LET&#x27;S BUILD SOMETHING.");
    expect(html).toContain('href="/portfolio"');
    expect(html).toContain('href="/#contact"');
    expect(html).toContain('"@type":"AboutPage"');
    expect(html).toContain('"@type":"Person"');
    expect(html).not.toMatch(/podcast|NFT|Web3/i);
  });

  it("exposes every published portfolio project for /portfolio without JS", () => {
    const html = fs.readFileSync(path.join(distDir, "portfolio.html"), "utf-8");
    const meta = getRouteSeoMeta("/portfolio");

    expect(html).toContain(`<title>${meta.title.replace(/&/g, "&amp;")}</title>`);
    expect(html).toContain('<link rel="canonical" href="https://ahebrides.co.uk/portfolio" />');
    expect(html).toContain("Ideas made visible.");
    for (const project of PUBLISHED_PROJECTS) {
      expect(html).toContain(`id="${project.slug}"`);
    }
    // Filtering is client-only: nothing is hidden in the server render.
    expect(html).not.toMatch(/<(section|article)[^>]*\shidden=""/);
    expect(html).toContain("Kazuhiro Miyagawa");
    expect(html).toContain('href="/case-study/de-tha-dol"');
    expect(html).toContain('href="https://www.instagram.com/art_tee_show/reel/DfsUyaBovHb/"');
    expect(html).toContain('href="/?interest=collection#contact"');
    expect(html).toContain("Your business. Your story. A different way to tell it.");
    expect(html).toContain('"@type":"CollectionPage"');
    expect(html).toContain('"@type":"VideoObject"');
  });

  it("presents AILLEURS., THE COUNTER. and NPCs. accurately without JS", () => {
    const html = fs.readFileSync(path.join(distDir, "portfolio.html"), "utf-8");
    // AILLEURS.: artist credit, released film link, both colourways
    expect(html).toContain("An artwork. A character. A city.");
    expect(html).toContain("Miloo (@miloo_inside)");
    expect(html).toContain("It is not AI-generated.");
    expect(html).toContain('href="https://www.instagram.com/art_tee_show/reel/DgXBpxvIFoI/"');
    expect(html).toContain("White, Carmine Red");
    // THE COUNTER.: series framing and honest status
    expect(html).toContain("An A.HEBRIDES. Original Series");
    expect(html).toContain("Behind every service, there&#x27;s another story.");
    expect(html).toContain("No pilot, teaser or episode has been released.");
    // NPCs.: in production, independence disclaimer
    expect(html).toContain("Episode 001: Grand Theft Apparel.");
    expect(html).toContain("In production");
    expect(html).toContain("not affiliated with, endorsed by or connected to any video game publisher");
    // No obsolete promotional dates or third-party franchise names
    expect(html).not.toMatch(/coming (this fall|2026)|premiere|fall 2025|Leonida|Rockstar|\bGTA\b/i);
  });

  it("never publishes unreleased or asset-less projects", () => {
    const html = fs.readFileSync(path.join(distDir, "portfolio.html"), "utf-8");
    for (const project of PORTFOLIO_PROJECTS.filter((p) => !p.published)) {
      expect(html).not.toContain(`id="${project.slug}"`);
    }
    expect(html).not.toContain("case-study/ailleurs");
    expect(html).not.toContain("case-study-003");
  });

  it("references only public media files that exist", () => {
    for (const route of ROUTE_SEO_LIST) {
      const urls = JSON.stringify(route.jsonLd).match(/https:\/\/ahebrides\.co\.uk\/(og|media)\/[^"]+/g) ?? [];
      for (const url of [...urls, route.ogImage]) {
        const rel = url.replace("https://ahebrides.co.uk/", "");
        expect(fs.existsSync(path.join(distDir, rel)), rel).toBe(true);
      }
    }
  });

  it("marks 404.html as noindex, nofollow", () => {
    const html = fs.readFileSync(path.join(distDir, "404.html"), "utf-8");
    expect(html).toContain('<meta name="robots" content="noindex, nofollow" />');
    expect(html).toContain("NOT FOUND.");
  });

  it("generates sitemap.xml containing all canonical indexable routes", () => {
    const sitemap = fs.readFileSync(path.join(distDir, "sitemap.xml"), "utf-8");
    for (const route of ROUTE_SEO_LIST.filter(isIndexable)) {
      expect(sitemap).toContain(`<loc>${route.canonical}</loc>`);
    }
    // Every public page except the in-construction Motion archive and THE INDEX. holding page stays indexable.
    expect(ROUTE_SEO_LIST.filter((r) => !isIndexable(r)).map((r) => r.path)).toEqual(["/motion", "/the-index"]);
  });

  it("lists the new public pages in llms.txt", () => {
    const llms = fs.readFileSync(path.join(distDir, "llms.txt"), "utf-8");
    expect(llms).toContain("https://ahebrides.co.uk/about");
    expect(llms).toContain("https://ahebrides.co.uk/portfolio");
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
