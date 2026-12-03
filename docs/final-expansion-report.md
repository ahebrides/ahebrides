# A.HEBRIDES. Final Expansion Pass: THE INDEX. & Visual Refinements

Branch `final-expansion`, from main `6fee4ae`. Not merged and not deployed.

## Summary

1. **THE INDEX.** (`/the-index`) is now a working creative archive. It replaces the Coming Soon page, is indexable and is in the sitemap. It has two views that share one selection and one set of filters:
   - **Explore:** a spatial map drawn with Three.js.
   - **Browse:** a searchable, filterable, image-led grid.
2. **THE ASH LONG. COLLECTION REMASTER.** is a typography-led teaser after the seven projects. It is labelled In development / Coming soon. It has no number, is not counted with the projects and gives no date.
3. **Digital Experiences:**
   - The new Carmine product page is the main visual, with the card digits redacted.
   - The gallery runs mobile, desktop, mobile: ERASED on mobile, the ERASED launch page, and the AILLEURS. pre-launch page on mobile.
   - The homepage card uses the AILLEURS. landing page.
4. **AI Solutions & Consultancy:** the single location-plates card is replaced by the full five-card **HOW ERASED WAS MADE.** breakdown, with an accessible enlarge viewer. The homepage card shows The Cast and The Locations whole, side by side.
5. **THE COUNTER.:** the complete, uncropped poster.

## THE INDEX.

### Data model: `src/data/creativeIndex.ts`

Entities are derived from the existing records, so nothing is described twice:
- `PUBLISHED_PROJECTS` and its chapters
- `MOTION_FILMS` and `MOTION_SERIES`
- `UPCOMING_PROJECTS`
- `ERASED_METHOD`
- `SERVICES`

The archive only adds finer-grained entities and the labelled relationships between them.

Each entity has an id, title, type, kind, description, image (with native ratio and focus), status, an `unreleased` flag, destination, optional verified external link, project, artist and verified metadata. Each relationship has a label in both directions, for example ERASED → Kazuhiro Miyagawa is "Artwork by", and the reverse is "Artist collaboration".

**Counts:** 48 entities (47 entries plus the studio) and 67 relationships.

| Type | Count |
|---|---|
| Studio | 1 |
| Project | 7 |
| Upcoming project | 1 |
| Film | 8 (5 released films, 2 reel series, NPCs. Episode 001 in production) |
| Artist | 2 |
| Original artwork | 3 |
| Collection | 3 |
| Campaign | 4 |
| Character | 3 |
| Environment | 4 |
| Production artefact | 7 |
| Case study | 2 |
| Digital experience | 3 |

Every requested connection is present. For ERASED, these are:
- Kazuhiro Miyagawa (Artwork by)
- ŌSAKA SIX (Related collection)
- the original collage
- the sweatshirt
- the script, the cast and the locations (Production process)
- the short film
- the lookbook
- the Tapstitch submission (shown as a submission only)

The AILLEURS., THE COUNTER., NPCs., DÈ THA DOL?, HEAVY DUTY REMASTER and ŌSAKA SIX connections follow the brief. Every connection is to something documented on this site.

### Explore view

- `src/components/the-index/archiveLayout.ts` holds the layout. It is pure, deterministic and tested.
- **Overview:** A.HEBRIDES. at the centre, with the eight projects (including the teaser) on an ellipse in portfolio order.
- **Selection:** the chosen item moves to the centre, and its direct connections take even places on an orbit around it. Each one shows its relationship label. Everything else steps back. There is no force simulation, and never more than one item's connections at a time.
- `ArchiveExplore.tsx`: every node is a real `<button>`, in focus order (selection, then connections, then the ring). The `aria-label` gives the title, type, relationship and status. The camera frames the focus, and a slight pointer parallax runs for mouse users only.
- `archiveStage.ts` (Three.js, loaded through a dynamic import, about 3.5 kB):
  - draws the images and hairlines under the HTML layer, in CSS-pixel space
  - uploads textures without colour-space conversion and writes them out unchanged
  - crops exactly like `object-fit: cover`, using each image's own focus
  - uses mipmaps so downscaled images stay clean
  - adds no grading or darkening; this is the same fidelity rule as the menu preview
- **Fallback:** without WebGL, on touch devices, or if the context is lost, the same buttons show their own `<img>` and an SVG draws the lines.

### Browse view and detail panel

- **Browse:** search covers titles, artists, project names, kinds and descriptions, and ignores accents. There are filters for type (12) and project (8). A result count is announced to screen readers.
- **Detail panel** (persistent on desktop, a bottom sheet below 1024px):
  - shows the preview whole at its native ratio, the classification, title, status, description and verified metadata
  - lists connected work with relationship labels; each item selects that entity
  - offers direct actions: VIEW PROJECT., WATCH THE FILM. (only where a verified film URL exists), read the case study, or visit artteeshow.com
- **Phones:** Browse only. Below 768px the map was cramped and its labels collided, so the view switch is hidden there.
- **Shared state:** view and selection live in the query string (`?view=browse&item=erased`). They are written with `history.replaceState`, so choosing an item never scrolls or moves focus.

### Publishing

| Item | Change |
|---|---|
| Robots | `index, follow` |
| Title | "THE INDEX. \| Creative Archive \| A.HEBRIDES." |
| Social image | `/og/the-index.jpg` (made from the overview screenshot) |
| Structured data | `CollectionPage` with an `ItemList` of every entry |
| Sitemap | Now 7 URLs |
| Menu | The Index destination says "Creative archive", previews with the ERASED campaign image, and links to Explore, Browse and "ERASED, connected" |
| Footer | Picks up the change from the registry |
| `llms.txt` | Has an Index block, the Ash Long teaser and the ERASED methodology note |
| Prerendered page | Holds the heading, the overview detail panel and "The archive, in full." (every entry as a plain link), so it is useful without JavaScript |

## Assets used

All of these were located on this Mac and inspected before use.

| Brief | Source file | Repo asset |
|---|---|---|
| IMAGE 8 | Desktop/Screenshot 2026-12-03 at 18.06.29.png | `services/storefront-ailleurs-carmine(-sm).jpg` (1600/800 wide) |
| IMAGE 5 | Desktop/Screenshot 2026-12-03 at 17.57.46.png | `services/storefront-ailleurs-landing(-sm).jpg` |
| IMAGE 6 | Downloads/ERASED - 360GSM SNOW-WASHED SWEATER · … .png | `services/storefront-erased-mobile(-sm).jpg` (780/390 wide, native 1284×2478) |
| IMAGE 7 | ArtTeeShow Master File/Ailleurs/ailleurs-390-top-desktop-photo-only.png | `services/storefront-ailleurs-prelaunch-mobile(-sm).jpg` (native 780×1688) |
| IMAGES 10–14 | Downloads/erased-x-card-1…5-*.png | `portfolio/erased/method/card-1…5-*(-sm).jpg` (1080×1350 and 540) |
| THE COUNTER. poster | Downloads/Warm Café Counter Poster.png (1055×1491) | replaces `portfolio/counter/title-treatment(-sm).jpg` |

Notes on the assets:
- **Format:** the brief names `.webp` files. The supplied files on disk are PNGs with the same names.
- **IMAGE 8 redaction:** the screenshot showed "VISA 9188" inside the Shop Pay button. The card badge and digits were painted over in the button's own colour (37, 27, 96), so the button now reads "Buy with shop". Nothing else was changed.
- **IMAGES 5 and 8:** the macOS menu-bar strip (68 px) was cropped from the top. No other cropping.
- **THE COUNTER.:** the repository file was a crop. It was 800 px wide against the original's 1055, with the whole left column of series notes cut off. It is now the complete original at its native 1055/1491 ratio. On the page, the rendered ratio is 0.708, matching the original, so nothing is cropped. The change is local to this chapter's data.
- **Image tool:** all processing used a small CoreGraphics script, because ImageMagick and Pillow aren't installed. Colour profiles are kept.

## Missing or unconfirmed assets

- **Ash Long:** the repository has no Ash Long imagery. A 2025 folder exists at `/Users/laurent/Documents/Monsieur Dandy/Art Tee Show/Ash_Long Collection`, with promo posters, carousels and product mockups. Those posters carry the old ART TEE SHOW branding and QR codes, and their approval for this site couldn't be confirmed. Following the brief, the teaser is typography-led. Adding an approved image later is one field in `UPCOMING_PROJECTS`.
- **No portraits** of Miloo or Kazu are published, so artists appear as typographic tiles.

## Things to check

- **THE COUNTER. poster text.** The now-visible left column says "COMING 2026", "2 part series premiere" and "Presented by AI Studios". These are the poster's own words, which the brief said not to change. The site's copy still says no pilot or episode has been released, and it is now December 2026. You may want a newer poster.
- **Homepage photos.** The homepage Digital Experiences card (IMAGE 5) and the Film & Creative Production card above it now show the same Métro-stairs photograph: one as the store page, one as the campaign still.
- **Explore relies on visuals.** The detail panel and Browse carry everything in text for screen readers, but the map itself is a visual layout.
- **Bundle size.** The main bundle is 602 kB minified (177 kB gzipped), up from 546 / 162 kB. That is THE INDEX. page, its data and the breakdown viewer. Three.js remains a separate on-demand chunk. Lazy-loading the Index route would need a change to the SSR setup, so it was not done here.
- **Untested:** Safari, real devices and screen readers. All browser checks were done in Chrome.

## Performance

- **Rendering:**
  - The Three.js stage is imported only on the client, and only with a fine pointer and WebGL.
  - There is one renderer, frames are drawn only while something moves, DPR is capped at 2, and there is a 40-texture limit with eviction.
  - Everything is disposed on unmount.
  - A hidden tab never renders, and rendering resumes when the tab becomes visible.
- **Images:**
  - Textures use the small rendition when it covers the displayed size.
  - Browse images are lazy and use the small renditions.
  - Detail images use `srcset`.
- **Prerendering:** no browser API is used during server rendering. Query-string state is read in an effect.

## Validation

- `npm run build`: passes. 9 pages prerendered, sitemap with 7 URLs.
- `npx vitest run`: **72 tests pass across 9 files.** The new `src/test/finalExpansion.test.ts` adds 14 tests:
  - relationship integrity
  - every entity is connected
  - the seven projects plus the teaser
  - ERASED's labelled connections
  - unreleased status
  - search and project filter
  - deterministic layout
  - every archive link resolves to a real page and anchor in `dist`
  - no em dashes
  - Index metadata
  - the Ash Long teaser and the count of 7
  - the Digital Experiences images and captions
  - the five cards in order
  - the poster ratio

  Older tests were updated where THE INDEX. stopped being a noindex holding page.
- `npm run lint`: the same 10 earlier problems (3 errors, 7 warnings) and none in new files.
- **Browser (Chrome):**
  - THE INDEX.: overview, selection, re-centring, Browse search ("kazu" gives 7 of 47), mobile Browse and sheet, the HTML/SVG fallback on touch, and that a selection is written to the URL.
  - Services: the card viewer (opens at full height, arrow keys, Escape, focus returns to the card).
  - Homepage cards; COUNTER. poster ratio; the teaser.
  - Motion series, the menu and the enquiry links are unchanged; their earlier tests still pass.

## Screenshots: `docs/review/final-expansion/`

Captured with headless Chrome at 1440×900 @2x (desktop) and 390×844 @3x (mobile). There is no browser chrome, no debug UI and no personal data, and each was taken after images loaded.

- **Pages, desktop:** `desktop-01-about`, `02-portfolio`, `03-motion`, `04-case-study-001`, `05-case-study-002`, `06-services`, `07-the-index`
- **Pages, mobile:** `mobile-01` to `mobile-07`, the same pages
- **THE INDEX.:**
  - `desktop-08-index-overview`
  - `desktop-09-index-erased-selected`
  - `desktop-10-index-browse`
  - `mobile-08-index-browse`
  - `mobile-09-index-erased-detail`
- **Ash Long teaser:** `desktop-11-ash-long-teaser`, `mobile-10-ash-long-teaser`
- **Digital Experiences:** `desktop-12-services-digital-main`, `desktop-13-services-digital-gallery`, `mobile-11-services-digital-gallery`
- **ERASED breakdown:** `desktop-14-services-erased-breakdown`, `desktop-15-services-erased-breakdown-cards`, `mobile-12-services-erased-breakdown`
- **THE COUNTER. poster:** `desktop-16-counter-poster`, `mobile-13-counter-poster`
- **Homepage service cards:** `desktop-17-home-services`, `desktop-18-home-services-corrected`, `mobile-14-home-services-corrected`

## Files

**New**
- `src/data/creativeIndex.ts`
- `src/data/erasedMethod.ts`
- `src/components/the-index/archiveLayout.ts`, `archiveStage.ts`, `ArchiveExplore.tsx`, `ArchiveBrowse.tsx`, `ArchiveDetail.tsx`
- `src/components/ProcessBreakdown.tsx`
- `src/components/portfolio/UpcomingTeaser.tsx`
- `src/test/finalExpansion.test.ts`
- `public/og/the-index.jpg`
- the image assets listed above
- this report and the screenshots

**Modified**
- `src/pages/TheIndex.tsx` (rewritten), `src/pages/Services.tsx`, `src/pages/Portfolio.tsx`
- `src/components/ServicesSection.tsx`
- `src/data/services.ts`, `src/data/portfolio.ts`, `src/data/siteNavigation.ts`
- `src/lib/seo.ts`
- `src/index.css`
- `public/llms.txt`
- `src/assets/portfolio/counter/title-treatment(-sm).jpg`
- the tests in `immersiveNavigation`, `secondPass` and `seoPrerender`
