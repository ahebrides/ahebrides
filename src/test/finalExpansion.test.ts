import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  ARCHIVE_ENTITIES,
  ARCHIVE_RELATIONS,
  ARCHIVE_RING,
  connectionsOf,
  getEntity,
  inProject,
  matchesQuery,
} from "../data/creativeIndex";
import { PUBLISHED_PROJECTS, UPCOMING_PROJECTS } from "../data/portfolio";
import { ERASED_METHOD } from "../data/erasedMethod";
import { getService } from "../data/services";
import { layoutArchive } from "../components/the-index/archiveLayout";

const distDir = path.resolve(__dirname, "../../dist");
const read = (rel: string) => fs.readFileSync(path.join(distDir, rel), "utf-8");

describe("THE INDEX. archive model", () => {
  it("has unique ids and relationships between real entities, each with labels both ways", () => {
    const ids = ARCHIVE_ENTITIES.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of ARCHIVE_RELATIONS) {
      expect(getEntity(r.from), r.from).toBeTruthy();
      expect(getEntity(r.to), r.to).toBeTruthy();
      expect(r.label.length && r.back.length).toBeTruthy();
      expect(r.from).not.toBe(r.to);
    }
  });

  it("connects every entity to something", () => {
    for (const e of ARCHIVE_ENTITIES) expect(connectionsOf(e.id).length, e.id).toBeGreaterThan(0);
  });

  it("contains the seven published projects and the upcoming teaser, and nothing unpublished", () => {
    const projects = ARCHIVE_ENTITIES.filter((e) => e.type === "project").map((e) => e.id);
    expect(projects).toEqual(PUBLISHED_PROJECTS.map((p) => p.slug));
    expect(projects).toHaveLength(7);
    expect(ARCHIVE_ENTITIES.filter((e) => e.type === "upcoming").map((e) => e.id)).toEqual(["ash-long-remaster"]);
    expect(ARCHIVE_RING).toHaveLength(8);
    expect(getEntity("its-a-steal")?.type).toBe("film");
  });

  it("documents ERASED's connections as specified", () => {
    const labels = Object.fromEntries(connectionsOf("erased").map((c) => [c.entity.id, c.label]));
    expect(labels).toMatchObject({
      kazu: "Artwork by",
      "osaka-six": "Related collection",
      "erased-collage": "Original artwork",
      "erased-sweatshirt": "Garment",
      "erased-script": "Production process",
      "erased-cast": "Production process",
      "erased-locations": "Production process",
      "erased-short-film": "Released film",
      "erased-lookbook": "Motion lookbook",
      "erased-tapstitch": "Competition submission",
    });
  });

  it("keeps unreleased work labelled wherever it appears", () => {
    for (const id of ["the-counter", "counter-characters", "npcs", "npcs-episode-001", "key-lento", "ash-long-remaster"]) {
      const e = getEntity(id)!;
      expect(e.unreleased, id).toBe(true);
      expect(e.status, id).toMatch(/In development|In production|Coming soon/);
    }
    expect(getEntity("the-counter")!.status).toBe("In development");
    expect(getEntity("npcs")!.status).toBe("In production");
  });

  it("searches titles, artists, projects and descriptions, accent-insensitively", () => {
    const hits = (q: string) => ARCHIVE_ENTITIES.filter((e) => matchesQuery(e, q)).map((e) => e.id);
    expect(hits("kazuhiro")).toEqual(expect.arrayContaining(["kazu", "erased", "osaka-six", "erased-collage"]));
    expect(hits("osaka")).toContain("osaka-six");
    expect(hits("miloo")).toEqual(expect.arrayContaining(["miloo", "ailleurs", "ailleurs-collage"]));
    expect(hits("de tha dol")).toContain("de-tha-dol");
    expect(hits("zzzz")).toHaveLength(0);
    expect(ARCHIVE_ENTITIES.filter((e) => inProject(e, "npcs")).map((e) => e.id)).toEqual(
      expect.arrayContaining(["npcs", "key-lento", "npcs-sedan", "npcs-episode-001"])
    );
  });

  it("lays the map out deterministically, centring the selection among its connections", () => {
    const overview = layoutArchive(null);
    expect(overview.nodes).toHaveLength(9);
    expect(layoutArchive(null)).toEqual(overview);
    const focus = layoutArchive("erased");
    const centre = focus.nodes.find((n) => n.role === "selected")!;
    expect([centre.id, centre.x, centre.y]).toEqual(["erased", 0, 0]);
    expect(focus.nodes.filter((n) => n.role === "neighbour")).toHaveLength(10);
    expect(focus.edges.every((e) => e.label)).toBe(true);
  });

  it("points every archive link at a real prerendered page and anchor", () => {
    for (const e of ARCHIVE_ENTITIES) {
      if (!e.href) continue;
      const [pathname, hash] = e.href.split("#");
      const file = pathname === "/" ? "index.html" : `${pathname.slice(1)}.html`;
      expect(fs.existsSync(path.join(distDir, file)), `${e.id}: ${e.href}`).toBe(true);
      if (hash) expect(read(file), `${e.id}: ${e.href}`).toContain(`id="${hash}"`);
    }
    for (const e of ARCHIVE_ENTITIES) if (e.external) expect(e.external.href, e.id).toMatch(/^https:\/\//);
  });

  it("uses no em dashes", () => {
    const text = JSON.stringify([ARCHIVE_ENTITIES, ARCHIVE_RELATIONS]);
    expect(text).not.toContain("—");
  });

  it("publishes /the-index as a prerendered, indexable archive", () => {
    const html = read("the-index.html");
    expect(html).toContain("<title>THE INDEX. | Creative Archive | A.HEBRIDES.</title>");
    expect(html).toContain("An evolving archive of films, artworks, campaigns, characters, environments and ideas.");
    expect(html).toContain("The archive, in full.");
    expect(html).toContain('"@type":"ItemList"');
    expect(html).toContain('href="/case-study/de-tha-dol#three-builds"');
    expect(html).toContain('<meta property="og:image" content="https://ahebrides.co.uk/og/the-index.jpg" />');
    expect(read("llms.txt")).toContain("https://ahebrides.co.uk/the-index");
  });
});

describe("THE ASH LONG. teaser", () => {
  it("is upcoming, undated and not counted as a portfolio project", () => {
    expect(PUBLISHED_PROJECTS).toHaveLength(7);
    expect(UPCOMING_PROJECTS[0]).toMatchObject({ title: "THE ASH LONG.", subtitle: "COLLECTION REMASTER.", statusLabel: "In development / Coming soon" });
    const html = read("portfolio.html");
    expect(html).toContain('id="ash-long-remaster"');
    expect(html).toContain("A collection revisited. A new visual chapter.");
    expect(html).toContain("No release date has been announced.");
    expect(html).toMatch(/7<!-- -->\s*<!-- -->projects|7 projects/);
  });
});

describe("Visual replacements", () => {
  it("uses the requested Digital Experiences screenshots, mobile-desktop-mobile", () => {
    const s = getService("digital-experiences");
    expect(s.visual.label).toBe("Live website · AILLEURS. product page (Shopify)");
    expect(s.visual.src).toContain("storefront-ailleurs-carmine");
    expect(s.homeVisuals?.[0].src).toContain("storefront-ailleurs-landing");
    expect(s.gallery.map((g) => g.label)).toEqual([
      "Live website · ERASED product page on mobile",
      "Live website · ERASED launch page",
      "Live website · AILLEURS. pre-launch experience on mobile (before the drop)",
    ]);
  });

  it("shows the five ERASED production cards in order on /services and two on the homepage", () => {
    expect(ERASED_METHOD.map((c) => c.title)).toEqual(["The Artwork", "The Script", "The Cast", "The Locations", "The Short Film"]);
    const ai = getService("ai-solutions");
    expect(ai.breakdown?.steps).toHaveLength(5);
    expect(ai.homeVisuals?.map((v) => v.src)).toEqual([ERASED_METHOD[2].src, ERASED_METHOD[3].src]);
    const html = read("services.html");
    expect(html).toContain("How ERASED was made.");
    expect(html).toContain("From original artwork to finished film.");
    for (const c of ERASED_METHOD) expect(html).toContain(c.alt.replace(/'/g, "&#x27;"));
    expect(html).toContain("there is no public deployment to show yet");
  });

  it("shows THE COUNTER. poster at its full native ratio", () => {
    const counter = PUBLISHED_PROJECTS.find((p) => p.slug === "the-counter")!;
    const poster = counter.chapters!.find((c) => c.id === "visual-development")!.media![0];
    expect(poster.ratio).toBe("1055/1491");
    expect(poster.width).toBe(1055);
  });
});
