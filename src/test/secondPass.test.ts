import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { ROUTE_SEO_LIST, isIndexable } from "../lib/seo";
import { PUBLISHED_PROJECTS, STATUS_LABEL } from "../data/portfolio";
import { MOTION_FILMS } from "../data/motion";
import { SITE_NAVIGATION } from "../data/siteNavigation";

const distDir = path.resolve(__dirname, "../../dist");
const read = (rel: string) => fs.readFileSync(path.join(distDir, rel), "utf-8");

const ORDER = ["ailleurs", "the-counter", "npcs", "de-tha-dol", "heavy-duty-remaster", "osaka-six", "erased"];

const PAGES: Record<string, string> = {
  "/": "index.html",
  "/about": "about.html",
  "/portfolio": "portfolio.html",
  "/motion": "motion.html",
  "/case-study/artteeshow": "case-study/artteeshow.html",
  "/case-study/de-tha-dol": "case-study/de-tha-dol.html",
  "/the-index": "the-index.html",
  "/services": "services.html",
};

describe("Second pass: portfolio order and content", () => {
  it("publishes the seven projects in the exact editorial order, numbered 01 to 07", () => {
    expect(PUBLISHED_PROJECTS.map((p) => p.slug)).toEqual(ORDER);
    expect(PUBLISHED_PROJECTS.map((p) => p.number)).toEqual(["01", "02", "03", "04", "05", "06", "07"]);
  });

  it("renders the project sections in the same order in the prerendered page", () => {
    const html = read("portfolio.html");
    const positions = ORDER.map((slug) => html.indexOf(`<section id="${slug}"`));
    positions.forEach((pos, i) => expect(pos, ORDER[i]).toBeGreaterThan(-1));
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    // The introductory index follows the same order.
    const indexPositions = ORDER.map((slug) => html.indexOf(`href="/portfolio#${slug}"`));
    indexPositions.forEach((pos, i) => expect(pos, ORDER[i]).toBeGreaterThan(-1));
    expect([...indexPositions].sort((a, b) => a - b)).toEqual(indexPositions);
  });

  it("keeps the structured data collection in portfolio order", () => {
    const route = ROUTE_SEO_LIST.find((r) => r.path === "/portfolio")!;
    const json = JSON.stringify(route.jsonLd);
    const positions = ORDER.map((slug) => json.indexOf(`"@id":"https://ahebrides.co.uk/portfolio#${slug}"`));
    positions.forEach((pos) => expect(pos).toBeGreaterThan(-1));
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("shows accurate production statuses", () => {
    const status = Object.fromEntries(PUBLISHED_PROJECTS.map((p) => [p.slug, p.status]));
    expect(status).toEqual({
      ailleurs: "released",
      "the-counter": "in-development",
      npcs: "in-production",
      "de-tha-dol": "released",
      "heavy-duty-remaster": "released",
      "osaka-six": "released",
      erased: "released",
    });
    const html = read("portfolio.html");
    expect(html).toContain(STATUS_LABEL["in-development"]);
    expect(html).toContain(STATUS_LABEL["in-production"]);
  });

  it("presents ERASED accurately", () => {
    const html = read("portfolio.html");
    expect(html).toContain("Kazuhiro Miyagawa (@cor_aze)");
    expect(html).toContain("360GSM snow-washed sweatshirt");
    expect(html).toContain("Jujube Red");
    expect(html).toContain("25 pieces, never reprinted");
    expect(html).toContain("A competition submission.");
    expect(html).toContain("It does not represent an award, a selection or a partnership.");
    expect(html).not.toMatch(/hoodie/i);
    expect(html).not.toMatch(/(won|winner|winning|award-winning)[^<]{0,40}(Tapstitch|ComplexCon)/i);
  });

  it("preserves every verified film URL", () => {
    const portfolio = read("portfolio.html");
    const motion = read("motion.html");
    const verified = [
      "https://www.instagram.com/art_tee_show/reel/DgXBpxvIFoI/",
      "https://www.instagram.com/art_tee_show/reel/DfsUyaBovHb/",
      "https://www.instagram.com/art_tee_show/reel/DeAPCu6IrXB/",
      "https://www.instagram.com/art_tee_show/reel/DfVJl6EoEZb/",
    ];
    for (const url of verified) {
      expect(portfolio).toContain(`href="${url}"`);
      expect(motion).toContain(`href="${url}"`);
    }
    expect(motion).toContain('href="https://www.instagram.com/art_tee_show/reel/DgS9wySI0cu/"');
    // Each film is recorded once, with a specific (never generic) destination.
    const ids = MOTION_FILMS.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const film of MOTION_FILMS) {
      expect(film.watchUrl).toMatch(/^https:\/\/www\.instagram\.com\/(art_tee_show|_laurentb)\/reel\/[A-Za-z0-9_-]+\/$/);
    }
  });

  it("never presents THE COUNTER. or NPCs. as released films", () => {
    for (const film of MOTION_FILMS) {
      expect(["the-counter", "npcs"]).not.toContain(film.project);
    }
  });
});

describe("Second pass: homepage", () => {
  it("links the Selected Work previews to their portfolio anchors", () => {
    const html = read("index.html");
    expect(html).toContain("SELECTED WORK.");
    expect(html).toContain("Ideas made visible.");
    for (const slug of ["ailleurs", "the-counter", "npcs"]) {
      expect(html).toContain(`href="/portfolio#${slug}"`);
    }
    expect(html).toContain("VIEW THE PORTFOLIO.");
    // Selected Work now follows Services.
    expect(html.indexOf('id="services"')).toBeLessThan(html.indexOf('id="selected-work"'));
  });

  it("ships the updated Studio section", () => {
    const html = read("index.html");
    expect(html).toContain("I&#x27;m Laurent, a French-born creative director");
    expect(html).toContain("Believability is the craft.");
    expect(html).toContain("MORE ABOUT THE STUDIO.");
    const studio = html.slice(html.indexOf('id="studio-title"'), html.indexOf("</section>", html.indexOf('id="studio-title"')));
    expect(studio).not.toMatch(/world-class/i);
  });

  it("keeps one H1 and hides the small nav wordmark behind the hero", () => {
    const html = read("index.html");
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
    expect(html).toMatch(/<a[^>]*aria-hidden="true"[^>]*tabindex="-1"[^>]*href="\/"/);
  });
});

describe("Second pass: navigation and Motion", () => {
  it("offers every navigation destination, a skip link and a main landmark on every page", () => {
    for (const file of Object.values(PAGES)) {
      const html = read(file);
      for (const dest of SITE_NAVIGATION) expect(html, `${file} → ${dest.href}`).toContain(`href="${dest.href}"`);
      expect(html).toContain('href="#main"');
      expect(html).toContain('id="main"');
    }
  });

  it("publishes /motion as noindex, follow and keeps it out of the sitemap", () => {
    const html = read("motion.html");
    expect(html).toContain('<meta name="robots" content="noindex, follow" />');
    expect(html).toContain("In construction");
    expect(html).toContain("Stories in motion. Ideas brought to life.");
    expect(read("sitemap.xml")).not.toContain("/motion");
    for (const route of ROUTE_SEO_LIST.filter((r) => r.path !== "/motion" && r.path !== "/the-index")) {
      expect(isIndexable(route), route.path).toBe(true);
      expect(read(PAGES[route.path])).toContain('<meta name="robots" content="index, follow" />');
    }
  });

  it("gives long pages a prerendered anchor index that works without JavaScript", () => {
    for (const file of ["about.html", "case-study/artteeshow.html", "case-study/de-tha-dol.html"]) {
      const html = read(file);
      expect(html).toContain('aria-label="Contents"');
      const anchors = [...html.matchAll(/<nav aria-label="Contents"[\s\S]*?<\/nav>/g)][0][0].match(/href="#([^"]+)"/g) ?? [];
      expect(anchors.length).toBeGreaterThan(5);
      for (const a of anchors) expect(html).toContain(`id="${a.slice(7, -1)}"`);
    }
  });

  it("has no broken internal links or anchors", () => {
    for (const file of Object.values(PAGES)) {
      const html = read(file);
      const hrefs = [...html.matchAll(/href="(\/[^"]*|#[^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
      for (const href of hrefs) {
        if (/\.(png|jpe?g|svg|ico|webmanifest|css|js|xml|txt)$/.test(href)) continue;
        const [pathAndQuery, hash] = href.split("#");
        const pathname = (pathAndQuery || "").split("?")[0] || Object.keys(PAGES).find((k) => PAGES[k] === file)!;
        const target = PAGES[pathname];
        expect(target, `${file}: ${href}`).toBeDefined();
        if (hash) expect(read(target), `${file}: ${href}`).toContain(`id="${hash}"`);
      }
    }
  });

  it("keeps genuine 404 behaviour", () => {
    const toml = fs.readFileSync(path.resolve(__dirname, "../../netlify.toml"), "utf-8");
    expect(toml).toMatch(/from = "\/\*"\s+to = "\/404\.html"\s+status = 404/);
    expect(read("404.html")).toContain('<meta name="robots" content="noindex, nofollow" />');
  });
});
