import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { SERVICES } from "../data/services";
import { MOTION_FILMS, MOTION_SERIES } from "../data/motion";
import { SITE_NAVIGATION } from "../data/siteNavigation";

const distDir = path.resolve(__dirname, "../../dist");
const read = (rel: string) => fs.readFileSync(path.join(distDir, rel), "utf-8");

describe("Services", () => {
  it("defines the four disciplines with their anchors", () => {
    expect(SERVICES.map((s) => s.id)).toEqual(["creative-production", "brand-art-direction", "digital-experiences", "ai-solutions"]);
  });

  it("publishes /services as an indexable, prerendered page with every section", () => {
    const html = read("services.html");
    expect(html).toContain('<meta name="robots" content="index, follow" />');
    expect(html).toContain('<link rel="canonical" href="https://ahebrides.co.uk/services" />');
    expect(html).toContain('"@type":"OfferCatalog"');
    for (const s of SERVICES) {
      expect(html).toContain(`id="${s.id}"`);
      expect(html).toContain(s.title);
      expect(html).toContain(`href="/?interest=${s.interest}#contact"`);
    }
    expect(read("sitemap.xml")).toContain("<loc>https://ahebrides.co.uk/services</loc>");
    expect(read("llms.txt")).toContain("https://ahebrides.co.uk/services");
  });

  it("labels AI work honestly and distinguishes original artwork", () => {
    const html = read("services.html");
    expect(html).toContain("there is no public deployment to show yet");
    expect(html).toContain("Original artwork by Miloo · not AI-generated");
    expect(html).toContain("In development · THE COUNTER. original series");
  });

  it("links every homepage Learn more to its section on /services, keeping the old anchors", () => {
    const html = read("index.html");
    for (const s of SERVICES) expect(html).toContain(`href="/services#${s.id}"`);
    expect(html).toContain('href="/services"');
    expect(html).toContain("VIEW ALL SERVICES");
    for (const legacy of ["service-campaign-production", "service-brand-identity", "service-content-creation", "service-ai-influencer"]) {
      expect(html).toContain(`id="${legacy}"`);
    }
  });

  it("points the menu's Services destination at /services and its four sections", () => {
    const services = SITE_NAVIGATION.find((d) => d.id === "services")!;
    expect(services.href).toBe("/services");
    expect(services.children?.map((c) => c.href)).toEqual(SERVICES.map((s) => `/services#${s.id}`));
  });
});

describe("Homepage and header", () => {
  it("orders the homepage sections as specified", () => {
    const html = read("index.html");
    const order = ["data-hero", 'id="contradiction"', 'id="services"', 'id="selected-work"', 'id="work"', 'id="studio"', 'id="contact"', "<footer"];
    const pos = order.map((m) => html.indexOf(m));
    pos.forEach((p, i) => expect(p, order[i]).toBeGreaterThan(-1));
    expect([...pos].sort((a, b) => a - b)).toEqual(pos);
  });

  it("has no border under the global header", () => {
    const header = read("index.html").match(/<header class="fixed[^"]*"/)?.[0] ?? "";
    expect(header).not.toMatch(/border/);
  });

  it("presents Case Study 001 as the whole brand", () => {
    const html = read("index.html");
    expect(html).toContain("Building an independent artist-led streetwear brand from the Outer Hebrides.");
    expect(html).toContain("The digital experience · artteeshow.com");
    expect(html).not.toContain("artteeshow-1");
    expect(read("case-study/artteeshow.html")).toContain("artteeshow.com, December 2026");
  });
});

describe("Motion series", () => {
  it("groups films into two named series without duplicating records", () => {
    expect(MOTION_SERIES.map((s) => s.title)).toEqual(["The Heavy Duty Series.", "The Ōsaka Six Series."]);
    const ids = MOTION_FILMS.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    const urls = MOTION_FILMS.map((f) => f.watchUrl);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("renders both series shelves with every reel anchored and linked", () => {
    const html = read("motion.html");
    expect(html).toContain('<meta name="robots" content="noindex, follow" />');
    for (const series of MOTION_SERIES) {
      expect(html).toContain(`id="${series.id}"`);
      for (const film of MOTION_FILMS.filter((f) => f.series === series.id)) {
        expect(html).toContain(`id="${film.id}"`);
        expect(html).toContain(`href="${film.watchUrl}"`);
      }
    }
  });
});
