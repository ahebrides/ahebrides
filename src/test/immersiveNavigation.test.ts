import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { SITE_NAVIGATION, PORTFOLIO_NAV, allNavNodes } from "../data/siteNavigation";
import { PUBLISHED_PROJECTS } from "../data/portfolio";
import { MOTION_FILMS } from "../data/motion";

const distDir = path.resolve(__dirname, "../../dist");
const read = (rel: string) => fs.readFileSync(path.join(distDir, rel), "utf-8");
const fileFor = (pathname: string) =>
  pathname === "/" ? "index.html" : `${pathname.replace(/^\//, "")}.html`;

describe("Navigation registry", () => {
  it("lists the eight destinations in the specified order", () => {
    expect(SITE_NAVIGATION.map((d) => d.label)).toEqual([
      "Home", "About", "Portfolio", "Motion", "Case Studies", "Services", "The Index", "Contact",
    ]);
    expect(SITE_NAVIGATION.find((d) => d.id === "the-index")?.note).toBe("Creative archive");
    expect(SITE_NAVIGATION.find((d) => d.id === "motion")?.note).toBe("In construction");
  });

  it("derives the portfolio from src/data/portfolio.ts, in editorial order, with chapters", () => {
    expect(PORTFOLIO_NAV.map((p) => p.id)).toEqual(PUBLISHED_PROJECTS.map((p) => p.slug));
    const ailleurs = PORTFOLIO_NAV.find((p) => p.id === "ailleurs")!;
    expect(ailleurs.children?.map((c) => c.label)).toEqual([
      "Project overview",
      "The original artistic vision",
      "From collage to cinema",
      "One character. One wardrobe. Real places",
      "The completed fashion film",
      "Editorial campaign and release",
      "Project outcomes",
    ]);
    expect(PORTFOLIO_NAV.find((p) => p.id === "the-counter")?.note).toBe("In development");
    expect(PORTFOLIO_NAV.find((p) => p.id === "npcs")?.note).toBe("In production");
  });

  it("reuses the motion catalogue, with series grouped", () => {
    const motion = SITE_NAVIGATION.find((d) => d.id === "motion")!;
    const all = allNavNodes(motion.children);
    for (const film of MOTION_FILMS) expect(all.some((n) => n.href === `/motion#${film.id}`), film.id).toBe(true);
    expect(motion.children?.map((c) => c.id)).toContain("motion-heavy-duty-series");
    expect(motion.children?.map((c) => c.id)).toContain("motion-osaka-six-series");
  });

  it("uses unique, stable identifiers", () => {
    const ids = allNavNodes().map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("points every entry at a real page and a real anchor", () => {
    for (const node of allNavNodes()) {
      for (const href of [node.href, node.action?.href].filter(Boolean) as string[]) {
        if (href.startsWith("mailto:")) continue;
        const [pathAndQuery, hash] = href.split("#");
        const pathname = pathAndQuery.split("?")[0] || "/";
        const file = fileFor(pathname);
        expect(fs.existsSync(path.join(distDir, file)), `${node.id}: ${href}`).toBe(true);
        if (hash) expect(read(file), `${node.id}: ${href}`).toContain(`id="${hash}"`);
      }
    }
  });
});

describe("Header and THE INDEX. holding page", () => {
  it("renders a labelled MENU control and quick links in every prerendered page", () => {
    for (const file of ["index.html", "about.html", "portfolio.html", "services.html", "motion.html", "the-index.html", "case-study/artteeshow.html", "case-study/de-tha-dol.html"]) {
      const html = read(file);
      expect(html, file).toMatch(/aria-label="Menu: explore the studio"[^>]*>Menu/);
      expect(html, file).toContain('aria-haspopup="dialog"');
      expect(html, file).toContain('href="/portfolio"');
      expect(html, file).toContain('href="/#contact"');
    }
  });

  it("does not ship the old chapter navigator", () => {
    for (const file of ["about.html", "portfolio.html", "case-study/artteeshow.html"]) {
      expect(read(file)).not.toMatch(/index" aria-label|Portfolio index|About index/);
    }
  });

  it("publishes /the-index as an indexable creative archive in the sitemap", () => {
    const html = read("the-index.html");
    expect(html).toContain('<meta name="robots" content="index, follow" />');
    expect(html).toContain("THE INDEX.");
    expect(html).toContain("Everything starts somewhere. Everything connects.");
    expect(html).not.toContain("Coming soon.");
    expect(html).toContain('"@type":"CollectionPage"');
    expect(html).toContain('href="/portfolio#erased"');
    expect(read("sitemap.xml")).toContain("<loc>https://ahebrides.co.uk/the-index</loc>");
  });
});
