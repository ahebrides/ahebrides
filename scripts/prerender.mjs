import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrEntryPath = path.join(rootDir, "dist-ssr", "entry-server.js");

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");
const { render, ROUTE_SEO_LIST, getRouteSeoMeta, isIndexable, SITE_URL } = await import(
  pathToFileURL(ssrEntryPath).href
);

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function injectMetadata(html, meta) {
  let out = html;

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(meta.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeAttr(meta.robots)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(meta.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeAttr(meta.ogType)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapeAttr(meta.ogImageAlt)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />`
  );

  const jsonLdScript = `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(
    meta.jsonLd
  )}</script>`;
  out = out.replace("<!--SEO_JSONLD-->", jsonLdScript);

  return out;
}

function writeRouteHtml(routePath, outFile) {
  const appHtml = render(routePath);
  const meta = getRouteSeoMeta(routePath);
  let pageHtml = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  pageHtml = injectMetadata(pageHtml, meta);

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, pageHtml, "utf-8");
  console.log(`[prerender] Wrote ${path.relative(rootDir, outFile)} (${routePath})`);
}

for (const route of ROUTE_SEO_LIST) {
  const outFile =
    route.path === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, `${route.path.replace(/^\//, "")}.html`);
  writeRouteHtml(route.path, outFile);
}

// Prerender dedicated 404.html for real HTTP 404 responses on Netlify
writeRouteHtml("/404", path.join(distDir, "404.html"));

// Generate sitemap.xml from canonical indexable routes only. Prerendered pages
// marked noindex (e.g. /motion while in construction) are left out.
const today = new Date().toISOString().split("T")[0];
const indexableRoutes = ROUTE_SEO_LIST.filter(isIndexable);
const sitemapEntries = indexableRoutes.map((route) => {
  const priority = route.path === "/" ? "1.0" : "0.8";
  const changefreq = route.path === "/" ? "weekly" : "monthly";
  return [
    "  <url>",
    `    <loc>${escapeAttr(route.canonical)}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");
}).join("\n");

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  sitemapEntries,
  "</urlset>",
  "",
].join("\n");

fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf-8");
console.log(`[prerender] Wrote dist/sitemap.xml (${indexableRoutes.length} URLs, base: ${SITE_URL})`);
