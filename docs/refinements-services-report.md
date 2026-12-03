# A.HEBRIDES. Second-pass refinements and services expansion

Branch: `refinements-services` (from `main` at `54e57ad`). See section 12 for its commit and push status.

## 1. Header border (`SiteNav.tsx`)

- Removed `border-b` and both border-colour states from the fixed header. No other divider, shadow or pseudo-element draws a line there.
- Kept the homepage gradient, the solid state after scrolling, the wordmark reveal, the quick links and MENU.
- No layout change: the border was 1px inside the fixed header's own box.
- Editorial dividers elsewhere are untouched. The divider under the menu overlay's own top bar is also unchanged.

## 2. Cinematic preview image quality

**Causes found**

1. **Colour.** Textures were tagged sRGB, so WebGL decoded them to linear when sampling, but the custom `ShaderMaterial` never encoded its output back to sRGB. Every photo was therefore shown darker and with crushed shadows. On top of that the shader deliberately darkened the outgoing image (`a.rgb *= 1.0 - 0.45 * p`).
2. **Crop.** The plane was overscanned by 8% and tilted for the pointer effect, so the WebGL crop was tighter than the HTML image. It also ignored each image's focal point (`object-position`).
3. **Sharpness.** The preview always loaded `srcSmall` (about 1000px) and capped the pixel ratio at 1.5.
4. **Overlay.** A dark gradient covered the bottom third of the preview.

**Fixes**

- **Colour:** textures are uploaded with `NoColorSpace` and the shader writes them out unchanged, so source pixels pass straight through, just as an `<img>` shows them.
- **Grading:** removed the darkening, the cyan seam and the bottom gradient.
- **Crop:** the shader now reproduces CSS `object-fit: cover` with each image's own focal point, with no overscan and no geometry tilt. Pointer movement is reduced to a tiny drift that always stays inside the image, and at rest the zoom is exactly 1.0.
- **Sharpness:** the preview measures its displayed size and picks the smallest rendition that covers it at the device pixel ratio. That is the full-resolution file on desktop (for example, the 2000px NPCs. frame at 768×1078 device pixels). The pixel-ratio cap is now 2.
- **Transition:** shortened from 720ms to 480ms. Only the mask and a slight settle are animated, never the grade.

**Validation.** The same NPCs. preview was captured rendered by WebGL and by plain HTML, and the two crops compared pixel by pixel:

| | Mean luminance | Mean difference per channel |
|---|---|---|
| WebGL | 109.5 | 3.2 / 255 (resampling noise) |
| HTML | 109.6 | |

**Screenshots** (`docs/review/refinements/`):

| File | What it shows |
|---|---|
| `compare-01-menu-preview-BEFORE.jpg` | Previous build, darkened |
| `compare-02-menu-preview-AFTER.jpg` | This build |
| `compare-03-preview-webgl.png` | The NPCs. crop rendered by WebGL |
| `compare-04-preview-html-same-image.png` | The same crop as plain HTML |

## 3. `/services`

New page with four sections at the requested anchors: `#creative-production`, `#brand-art-direction`, `#digital-experiences`, `#ai-solutions`.

Each section has:
- a heading and a one-line proposition;
- a lead visual with a plain-language label (released work, live website, original artwork, process artefact);
- deliverables;
- why it matters;
- links to relevant work, each with its status;
- an honest note where needed;
- a service-specific enquiry button that preselects the project type;
- a gallery of further real visuals.

**Visuals by section**

- **Film & Creative Production:**
  - Lead: the AILLEURS. hero.
  - Gallery: ERASED film poster, IT'S A STEAL. cover, Dè Tha Dol? film cover, and THE COUNTER. (labelled "In development").
- **Brand & Art Direction:**
  - Lead: Heavy Duty hero.
  - Gallery: Ōsaka Six rail; Miloo's collage, labelled "Original artwork by Miloo · not AI-generated"; ERASED garment; ARTTEESHOW. packaging.
  - Includes a note separating artists' originals from AI-assisted campaign imagery.
- **Digital Experiences** (real screenshots of the live ARTTEESHOW. Shopify store):
  - AILLEURS. product page on desktop and mobile (1 December 2026).
  - ERASED launch page.
  - Artist spotlight on iPhone.
  - Plus links to both case studies and to this website and its menu.
- **AI Solutions & Consultancy:**
  - Lead: the ERASED "location plates" card, a real production-system artefact.
  - A note states plainly that there is no public deployment of product search or assistant work yet. That work is offered as consultancy and prototype engagements. (The `>_` search on artteeshow.com is a styled keyword search, not AI, so it isn't presented as an AI demo.)

**Shared model:** `src/data/services.ts` feeds the homepage section, `/services`, the menu registry, structured data and the enquiry keys. Brand → "Brand Identity", Web → "Website / E-commerce", AI → "AI Solutions", Film → "Film / Motion".

**SEO:**
- Route, metadata, canonical, `index, follow`, prerendered.
- In the sitemap, which now has 6 URLs.
- Structured data: `OfferCatalog` with four `Service` items, plus a breadcrumb.
- New `og/services.jpg`.
- A Services block in `llms.txt`.

## 4. Homepage Services section

- Replaced the text-only grid with an image-led 2×2 grid of real work: AILLEURS., Heavy Duty, the live store and the production plates.
- Hover: a slow push-in and a cyan rule. No darkening, and nothing depends on hover. On mobile the cards stack.
- Each card is a single link to `/services#…`, plus a **View all services** link to `/services`.
- The old anchors (`#service-campaign-production`, `#service-brand-identity`, `#service-content-creation`, `#service-ai-influencer`) are kept on the matching cards.

## 5. Homepage order

Hero, The Contradiction, **Services**, **Selected Work**, The Work, The Studio, Contact, Footer. This is enforced by a test, and the menu registry follows the same order.

## 6. Navigation

- The Services destination now opens `/services`. Its four disciplines link to their anchors, each with its own preview image, proposition and an "Enquire" action.
- The Case Study 001 preview now uses the live store screenshot.
- The footer reads from the same registry.

## 7. Motion: two campaign series

**Data model:** optional `series` on a film record, plus a `MOTION_SERIES` list of two collections. Each film exists once. Posters are now optional, so series reels are listed without invented poster frames.

**THE HEAVY DUTY SERIES.** 13 reels, each verified from its own public post (title from the caption, date from the post):

| Date | Reel |
|---|---|
| 29 Nov 2025 | The Heavy Duty squad |
| 28 Feb 2026 | The operation is complete |
| 4 Mar | The Ghost |
| 9 Mar | The Concrete |
| 13 Mar | The Idol |
| 19 Mar | The Carrier |
| 31 Mar | The Novelty |
| 12 Apr | The Novelty |
| 22 Apr | The Heart of Gold |
| 3 May | The Heart of Gold |
| 13 Jun | The Surgeon |
| 17 Jun | The final remaster |
| 24 Jun | Heavy Duty, as impossible fashion (yes& creator challenge entry, listed as an experiment) |

**THE ŌSAKA SIX SERIES.** 7 reels:

| Date (2026) | Reel |
|---|---|
| 15 Jan | Signal detected: 001 |
| 20 Jan | 002: The Baroque |
| 29 Jan | 003: Construct |
| 31 Jan | Visualizing the Construct (the Drop 003 teaser made for the Higgsfield Cinema Studio Challenge, published on @_laurentb; listed as an experiment) |
| 6 Feb | 004: Flora Mortis |
| 11 Feb | 005: Erased |
| 18 Feb | 006: Remains |

**On the page:**
- Each series is its own shelf, with the collection's existing key visual (the Heavy Duty van, the Ōsaka Six rail), a link to its portfolio project, and numbered rows.
- Each row shows the title, a caption-based line, the date, the category and a Watch ↗ link.
- Every reel has its own anchor (`/motion#osaka-six-005-erased`).
- The category filter covers series reels: "Motion experiment", for example, shows the two challenge entries.

**In the menu:** the Motion destination lists standalone films first, then the two series. Each series opens into its reels.

**Not used:**
- *The Conduit* (5 February) is a different tee, so it isn't in either series.
- *The Soldier* has no reel in the public grid.
- No durations are given, because none are confirmed.
- Poster frames for individual series reels exist only as Instagram thumbnails. I didn't download them; the rows are typographic instead.

Motion stays IN CONSTRUCTION, `noindex, follow`, and out of the sitemap.

## 8. Case Study 001

**Homepage** (`CaseStudiesSection.tsx`):
- New copy, as supplied.
- Three visuals, one per aspect of the brand:
  - **The brand:** the ARTTEESHOW. logo tee.
  - **The digital experience:** the live store's AILLEURS. product page.
  - **The creative output:** the Heavy Duty campaign.
- Shown as a justified row at native ratios, uncropped.
- Ōsaka Six no longer appears in this composition. It is still shown elsewhere.

**Case study page:**
- The page was already mostly Heavy Duty imagery, with one Ōsaka Six rail.
- I added the live store's product page on desktop and mobile to THE EXPERIENCE, captioned "artteeshow.com, December 2026: a later release shown on the same store", so it reads as the current store rather than part of the original scope.
- Nothing else was rewritten.

## 9. THE INDEX.: feasibility proposal

**Data.** The building blocks already exist as typed, stable-id records:
- projects and their chapters (`portfolio.ts`);
- films and series (`motion.ts`);
- services (`services.ts`);
- page sections (`siteNavigation.ts`).

THE INDEX. needs one extra layer: a small relationship file (e.g. `src/data/index-graph.ts`). Each node references an existing id, and each edge is typed:

| Edge type | Example |
|---|---|
| `made-with` | artist → work |
| `became` | ŌSAKA SIX → ERASED |
| `filmed-as` | project → film |
| `shown-in` | → case study |
| `process-of` | → process artefact |

Artists (Miloo, Kazuhiro Miyagawa, Lucid Call) would become first-class nodes built from the existing credits. Nothing needs to be duplicated, and tests can check that every edge points at a real record and a real anchor, as is already done for the navigation.

**Rendering.** Reuse the `previewStage` pattern:
- one on-demand renderer and the same texture cache;
- image planes laid out with the force-directed or timeline positions computed once on the CPU;
- a camera that eases between clusters;
- rendering only while moving.

A simple instanced-plane layout handles a few hundred nodes without post-processing.

**Accessibility and SEO.**
- The page stays a prerendered, crawlable list of records grouped by artist, project and year. The 3D layer only enhances it, exactly as the menu does now.
- Filters (artist, medium, year, status) can drive both the DOM list and the scene.

**Cost.** No new dependency. Most of the work is curating the relationships, about a day once the nodes are agreed. Building the interaction is the larger part.

## 10. Validation

- `npm run build`: passes. It prerenders 9 pages plus 404, with 6 sitemap URLs.
- `npm run test`: **58/58 pass** (8 files). New `refinements.test.ts` covers:
  - **Services:** ids, the prerendered page (anchors, canonical, `OfferCatalog`, enquiry links), sitemap and `llms.txt`, the honest AI and artwork labels, homepage Learn More links and the old anchors, and the menu's Services destination.
  - **Homepage and header:** section order, no header border, and the Case Study 001 copy and visuals.
  - **Motion:** two series with no duplicate ids or URLs, and every series reel anchored and linked.
  - Existing tests were updated for the new order, `/services`, the series and the `@_laurentb` reel.
- `npm run lint`: the same 10 existing problems (3 errors, 7 warnings in shadcn `ui/` files and `tailwind.config.ts`), none new.
- **Browser** (Chromium, desktop 1440px and mobile 375px):
  - Header has no line over the hero.
  - Menu preview matches the HTML image (measurements above).
  - Services grid and `/services` render; all 16 images load.
  - `/services#ai-solutions` and `/services#digital-experiences` (from the mobile menu) land below the header, with focus moved to the section.
  - Motion series shelves render; `/motion#osaka-six-series` lands below the filter bar; the "Motion experiment" filter shows exactly the two challenge entries.
  - No horizontal overflow on mobile, and no console errors.
- **Not tested:** Safari, real devices, a screen reader.
- **Bundle:** the main bundle is 546 kB minified (162 kB gzipped), up from 520.7 / 155.2 kB because of the Services page, the series data and new imports. The Three.js chunk is unchanged at 126 kB gzipped, loaded only on demand. New service screenshots add about 1 MB of source images, lazy-loaded with responsive sources.

## 11. Outstanding

- No public AI deployment to show; the section is labelled accordingly.
- Approved poster frames for the individual Heavy Duty and Ōsaka Six reels, if wanted on the cards.
- A high-resolution screenshot of this website's own menu for the Digital Experiences section. The browser pane only captures at about 800px, so the section links to the live site instead.
- The homepage Case Studies card for Dè Tha Dol? still uses its original imagery. The "world-class" wording flagged earlier was in the Case Study 001 description and has now been replaced.

## 12. Commit and push

Committed on `refinements-services` and pushed to `origin/refinements-services`. This follows the established workflow: a review branch first, and `main` only on your approval. Netlify builds production from `main` only.
