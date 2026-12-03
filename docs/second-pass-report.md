# A.HEBRIDES. Second pass: editorial refinement, navigation and motion archive

> **Superseded in part (revised navigation brief).** The persistent chapter navigator described below as "THE INDEX." (sections 4 and 5, and its files) has been removed. Site navigation is now the immersive EXPLORE THE STUDIO. overlay, opened from the MENU control: see `docs/immersive-navigation-report.md`. The name THE INDEX. now belongs only to the future project at `/the-index` (coming soon).

Branch: `second-pass-review` (from `main` at `8dea636`). Not merged into `main`. Not deployed to production.

## 1. Files created or modified

**Created**
- `src/data/navigation.ts`: shared navigation model (header, mobile menu, footer).
- `src/data/motion.ts`: central motion catalogue (`MOTION_FILMS`, `getFilm`, categories, dates).
- `src/components/the-index/TheIndex.tsx`: THE INDEX. chapter navigator.
- `src/components/the-index/IndexOrb.tsx`: orb wrapper with SVG fallback and lazy Three.js loading.
- `src/components/the-index/orbScene.ts`: the Three.js scene (only loaded in the browser, on demand).
- `src/components/the-index/ContentsList.tsx`: prerendered anchor index (no-JavaScript navigator).
- `src/components/SelectedWorkSection.tsx`: homepage SELECTED WORK.
- `src/pages/Motion.tsx`: /motion archive.
- `src/test/secondPass.test.ts`, `src/test/portfolioNavigation.test.tsx`: new regression tests.
- Assets: `src/assets/portfolio/erased/*` (11 images × 2 sizes), `src/assets/motion/its-a-steal-cover*.jpg`, `public/media/erased-film-poster.jpg`, `public/media/erased-lookbook-cover.jpg`, `public/media/erased-campaign.jpg`.
- `docs/review/second-pass/*.jpg`: 21 screenshots (13 desktop, 8 mobile).

**Modified**
- `src/components/SiteNav.tsx` (rewritten), `HeroSection.tsx`, `StudioSection.tsx`, `FooterSection.tsx`.
- `src/pages/Index.tsx`, `Portfolio.tsx`, `About.tsx`, `CaseStudyArtteeshow.tsx`, `CaseStudyDeThaDol.tsx`.
- `src/components/portfolio/FeatureLayout.tsx` (per-chapter films), `ProjectParts.tsx` (film dates).
- `src/data/portfolio.ts` (order, numbering, ERASED, film references).
- `src/hooks/useScrollToHash.ts`, `src/hooks/useFadeIn.ts`, `src/index.css`.
- `src/lib/seo.ts`, `src/entry-server.tsx`, `scripts/prerender.mjs` (Motion route, sitemap filter, VideoObjects from the catalogue).
- `src/App.tsx` (route `/motion`), `public/llms.txt` (new order, ERASED).
- `src/test/seoPrerender.test.ts` (sitemap test now checks indexable routes only).
- `package.json`, `package-lock.json` (`three`, `@types/three`).

## 2. Homepage branding

- The small A. HEBRIDES. wordmark in the header is hidden while the hero heading is on screen. It fades in once the heading passes under the header, then works as a normal home link.
- Its space is always reserved (opacity and visibility only), so nothing moves. The measured layout shift was 0.
- While hidden it is `aria-hidden` and out of the tab order. The hero keeps the page's only `<h1>`.
- On every other page the wordmark is visible from the start.

## 3. Global navigation

- A fixed 64px header on every page, now including the case studies. Their old "Back to Home" bars are replaced by the global nav plus a small row of cross-links.
- **Homepage over the photo:** transparent with a soft dark gradient for legibility. It turns solid (90% black with blur) after 24px of scrolling.
- **Desktop (1024px and up):** 13px medium-weight labels in 85% white (previously small, muted grey). The current page gets a cyan underline. On the homepage, Case Studies, Services and Contact are highlighted as their sections pass the middle of the screen.
- **Below 1024px:** a labelled **MENU** button opens a full-screen panel built on Radix Dialog.
  - Numbered large links, each 62px tall, with a visible CLOSE button.
  - Respects safe areas.
  - Focus stays inside the panel and Escape closes it.
  - Focus returns to the Menu button, and scrolling is locked and then restored.
  - The panel closes on navigation.
- **Destinations:** HOME, ABOUT, PORTFOLIO, MOTION, CASE STUDIES (`/#work`), SERVICES (`/#services`), CONTACT (`/#contact`). All come from `src/data/navigation.ts`; the footer uses the same list plus both case studies.
- **Skip link:** "Skip to content", the first focusable element on every page, pointing at `<main id="main">`.

## 4. THE INDEX.: design and Three.js

**The object.** One thin ring per chapter, nested like contour lines and tilted into perspective.
- Chapters already passed are brighter than those ahead.
- The current chapter's ring is drawn in the studio's muted cyan, with a small marker travelling round it as you read that chapter.
- A central axis rises with overall page progress.
- When the chapter changes, the object turns with a 700ms eased motion. There are no particles, no idle animation and no loading screen.

**Navigation.** Real anchors do the navigating (`/portfolio#erased`). The orb only shows position.
- Choosing an item, Previous or Next creates one history entry, so Back and Forward work.
- Passive scrolling never touches the URL.

**Rendering.**
- Three.js lives in `orbScene.ts`. It is fetched with a dynamic `import()` only when the browser supports WebGL and a page with THE INDEX. mounts it.
- It never runs during server rendering.
- Frames render only on state changes and during transitions, never in a continuous loop.
- Rendering is skipped while the canvas or the tab is hidden (IntersectionObserver plus `visibilitychange`).
- Pixel ratio is capped at 2, with a low-power context.
- Geometries, materials and the renderer are disposed, and the context is released, on unmount.

**Fallbacks.**
- An SVG drawing of the same object renders first and stays if WebGL or the chunk fails.
- With reduced motion, the transition is skipped.
- Without JavaScript, each long page has a prerendered **Contents** anchor list (Portfolio uses its existing Index), and the THE INDEX. controls are not rendered at all, so there are no dead buttons.

**Where it appears:** Portfolio (7 projects), About (7 chapters), Case Study 001 (8 sections), Case Study 002 (9 sections). Section ids were added to the case studies.

## 5. Desktop and mobile behaviour

**Desktop (768px and up)**
- A brief taken literally (a navigator in the right-hand margin) would overlap the full-bleed photography on these pages. Instead THE INDEX. is docked into a sticky bar under the header, so it never covers text, images or controls.
  - **Portfolio:** it sits on the right of the existing category-filter bar. The filter bar moved from `top-0` to below the header.
  - **About and case studies:** a slim 48px chapter bar appears after the introduction.
- The bar shows the orb, "03 / 07", the chapter name (on the Portfolio bar only from 1536px wide, to leave room for the filters), Previous, Next and an **Index** button.
- The Index button opens a panel with a larger orb, the full list with statuses, "% read" and "Back to the beginning".
- A cyan hairline shows page progress.

**Mobile (below 768px)**
- A small pill ("02 / 07 · THE COUNTER.") sits 14px above the bottom safe area.
- Tapping it opens a bottom sheet with the orb, the full list, PREV, TOP and NEXT buttons, and CLOSE.
- The pill hides before the first chapter, and whenever the footer or a marked area is on screen: the final call to action, the About "Work With Me" section and the homepage contact form.

**Filters and offsets**
- Choosing a project hidden by the active filter resets the filter to All Work first. This covers deep links too.
- Anchors land below the header (`scroll-padding-top: 5rem`). Portfolio and Motion sections add the filter bar's height.

**Scroll behaviour (`useScrollToHash`)**
- One instant jump; if the target isn't rendered yet, it waits a few frames.
- It then keeps the target aligned while images load, but stops as soon as the visitor scrolls, taps, clicks or presses a key, and always after 1.5 seconds.
- Back and Forward without a hash are left to the browser.
- No smooth animation is forced, so reduced-motion preferences are respected.

**Fade-ins (`useFadeIn` + CSS)**
- Content is now visible by default.
- After hydration, only sections still below the fold are briefly hidden and then fade in.
- Nothing is hidden for reduced-motion users or when IntersectionObserver is unavailable.

## 6. Portfolio order and editorial changes

- **Order (from `src/data/portfolio.ts` only):** 01 AILLEURS., 02 THE COUNTER., 03 NPCs., 04 DÈ THA DOL?, 05 HEAVY DUTY REMASTER, 06 ŌSAKA SIX, 07 ERASED.
- The "featured / originals" split is removed. Projects render as one sequence on alternating backgrounds. The intro now notes that original productions carry their status.
- The same order drives the intro index, the sections, THE INDEX., the homepage previews (first three projects), the JSON-LD ItemList and `llms.txt`. Slugs are unchanged.
- The ŌSAKA SIX intro now says that one of its six works, ERASED, later became a sweatshirt with its own film and campaign (Project 07).
- AILLEURS., THE COUNTER., NPCs., Dè Tha Dol?, Heavy Duty Remaster and Ōsaka Six keep their approved imagery, copy, credits, statuses, disclaimer and verified film links.
- Films are now single records in the motion catalogue, referenced by the portfolio.
- The AILLEURS. film now carries its verified publication date (30 November 2026, from the reel's own metadata). This also feeds `uploadDate` in its VideoObject.
- I did not rewrite the existing project copy beyond the above. A deeper line-by-line pass on Heavy Duty and Ōsaka Six (see section 14) would need your approval of new wording.

## 7. ERASED: assets and verified destinations

**Classification:** Fashion Film · Artist Collaboration · Product Campaign · Creative Direction. **Context:** ARTTEESHOW. × Kazuhiro Miyagawa. **Status:** released.

**Specification**, verified against the live Shopify template (`templates/product.erased.json`, theme pull of 1 December 2026) and the published captions:

| Field | Value |
|---|---|
| Garment | 360GSM, snow-washed, oversized sweatshirt |
| Edition | 25 pieces, never reprinted |
| Colourways | Jujube Red (lead), Blackish Green, Snow-Washed Black (from the lookbook caption) |
| Release | 3 October 2026 (`drop_datetime` and the film caption) |
| Front | Small ARTTEESHOW. wordmark |
| Back | Kazu's collage, printed large |

**Chapters, with assets**

| # | Chapter | Assets (source) |
|---|---|---|
| 01 | Kazu's original artwork | "How ERASED was made, 01" card (`erased-x-card-1-the-artwork.png`) |
| 02 | The garment | Front, harbour wall (`erased-front.png`); back, flat lay on rocks (`erased-flat-lay.jpg`) |
| 03 | The short film | Platform frame poster (`ERASED-go-live/screenshots/ERASED-PLATFORM-SHOT.png`) + "The locations" process card |
| 04 | The lookbook | Lookbook cover (`erased-lookbook-cover.png`) + Ōsaka carriage look (`erased-streetwear-portrait.jpg`) |
| 05 | A competition submission | Tapstitch / ComplexCon key visual (`ERASED-OUTER-HEBRIDES.png`) |
| 06 | The editorial campaign | Back-print detail (`erased-hero-mobile.jpg`), rehearsal room (`Erased-lookbook-reel/osaka-rehearsal-studio-3.jpg`) |
| Hero | | Sunset rocks (`erased-hero-desktop.jpg`) |

**Verified destinations** (each read from the public post's own metadata):

| Work | URL | Published |
|---|---|---|
| ERASED short film | https://www.instagram.com/art_tee_show/reel/DeAPCu6IrXB/ | 2 October 2026. Credits from caption: Film A.HEBRIDES. Studios; Music Urban Dreams by Lucid Call; Artwork @cor_aze |
| ERASED lookbook | https://www.instagram.com/art_tee_show/reel/DfVJl6EoEZb/ | 4 November 2026 |
| IT'S A STEAL. (Black Friday) | https://www.instagram.com/art_tee_show/reel/DgS9wySI0cu/ | 28 November 2026 |

**Kept separate**
- **Tapstitch:** described only as "a competition submission" ("It does not represent an award, a selection or a partnership"). The visual carries the Tapstitch and ComplexCon marks.
- **XyberDreams Hero Product Awards** (Instagram post of 18 November 2026): mentioned once in a small note, as a separate public-vote entry with no result claimed. The "Vote for ERASED" graphics belong to XyberDreams, not Tapstitch, and are not used.
- **IT'S A STEAL.:** appears in /motion only. Its portfolio entry stays unpublished.

**Things I avoided or need you to confirm**
- I avoided the word "hoodie", any claim that the collage is or isn't AI-made, and any win or selection wording.
- The **film poster** is the platform frame used for the film's opening scene and its "short film" card. It is not a frame exported from the final cut.
- The **rehearsal-room drummer still** is captioned as editorial, not as part of the lookbook, because I couldn't confirm it appears in the reel.

## 8. Homepage: SELECTED WORK.

- Placed after the Contradiction section and before Services, with the supplied title and copy.
- The first three projects from the data model: AILLEURS. as a large lead card; THE COUNTER. and NPCs. stacked beside it. Each card shows its hero image, number, preview line ("Fashion film / Artist collaboration", "Original series / In development", "Original mini-series / In production") and title.
- Each preview is a single link to `/portfolio#slug`.
- No carousel. On mobile the cards stack.
- CTA: **VIEW THE PORTFOLIO.** → `/portfolio`, plus "7 projects in the full portfolio, including 4 more." (counted from the data).

## 9. Studio section

- Portrait-led layout and the approved founder portrait kept.
- Copy replaced with the supplied text, lightly adjusted for the layout: "That experience shapes how I approach every project: …".
- "Technology is the medium. Believability is the craft." and "Geography used to be a cage. Now it's the story." are kept as accent lines.
- "world-class" removed.
- Signature now reads "Founder & Creative Director, A.HEBRIDES.", with a **MORE ABOUT THE STUDIO.** button to `/about`.

## 10. Motion archive (/motion)

- **Header:** MOTION., "Stories in motion. Ideas brought to life.", and an **IN CONSTRUCTION** notice with the supplied text.
- **Category filter:** shows only categories that have films: Short film, Fashion film, Commercial campaign, Lookbook.
- **Layout:**
  - Featured film: AILLEURS.
  - Short films and campaigns: ERASED short film, Dè Tha Dol? community film, IT'S A STEAL.
  - Lookbooks and motion: ERASED lookbook.
- Every card is a click-to-watch poster linking to the verified reel in a new tab. No embeds and no autoplay. Vertical films keep their 9:16 and 4:5 formats.
- Metadata shown: category, confirmed date, credits where known, and a link back to the portfolio project.
- **Publishing:** in the main nav and footer, prerendered as `dist/motion.html` with `noindex, follow`, and excluded from `sitemap.xml`.
  - The sitemap is now built from `ROUTE_SEO_LIST.filter(isIndexable)`. A test asserts that /motion is the only non-indexable route.
- THE COUNTER. and NPCs. do not appear as films (enforced by a test).

## 11. Missing assets and unverified media links

- **Dè Tha Dol? motion and model reels:** related reels exist (`Dc9ANZKotFC`, 6 September; teaser `DfpkB4kIeQr`, 12 November; contest how-to `DdhMHbcBck-`). I couldn't match an approved local poster to each with certainty, so they're not published. Duplicate uploads with one like (`DfsRko3oDz0`, `DgTUHM4IYwr`) are ignored.
- **HEAVY DUTY REMASTER and ŌSAKA SIX motion:** no reel found in the twelve most recent public reels. The public grid doesn't load further without signing in.
- **Tapstitch submission:** only the still key visual was found locally. No published post or video link was found, so none is linked.
- **AILLEURS. campaign clips** beyond the main film: the 27 November post (`DgPetXLIsO0`) is a teaser announcement, not a clip, so it isn't listed.
- **Durations:** confirmed only for Dè Tha Dol? (34 seconds). The others show the format only.
- **ERASED film:** a frame from the actual cut, if you'd prefer one to the platform frame.
- **Other ERASED lookbook looks** (basement, laundry, Glasgow): only the cover and the Ōsaka carriage still are used.
- **Unreviewed folder:** `~/Downloads/d3899f…/` holds many ChatGPT and mockup images (character sheets, product mockups). They weren't reviewed as approved campaign imagery, so none are used.

## 12. Performance and dependency impact

- **Added:** `three@^0.181.2` and `@types/three@^0.181.0` (dev).
- **Main bundle:** 448.5 kB to 515.5 kB minified (153.6 kB gzip). Most of the growth is the Radix Dialog and Popover used by the menu and THE INDEX., plus the new pages.
- **Three.js:** a separate 488 kB chunk (125 kB gzip), downloaded only when WebGL is available and a page with THE INDEX. is open. It is never loaded on the homepage or /motion.
- **New images:** about 6.3 MB of source assets across two renditions each, all lazy-loaded with `srcset`. Only the large hero on Portfolio and a few posters download early.
- **Lockfiles:** `package-lock.json` is updated. The repo also contains an old `bun.lockb` (last changed in early commits) that I can't update without bun.
  - If Netlify installs with bun, it should still resolve `three` from `package.json`, but it's worth checking the deploy log, or removing `bun.lockb` so Netlify uses npm.

## 13. Technical validation

**Build:** `npm run build` passes. It prerenders 7 pages plus 404, and the sitemap has 5 URLs (unchanged; /motion excluded).

**Tests:** `npm run test`, 38 of 38 pass (5 files). New coverage:
- Exact order and numbering, and section and index order in the HTML.
- Structured-data order and accurate statuses.
- ERASED facts and wording.
- Verified film URLs in both Portfolio and Motion.
- No COUNTER. or NPCs. films.
- Homepage preview links and Studio copy, with one H1 and a hidden wordmark on load.
- Every nav destination, the skip link and `main` on every page.
- /motion noindex and its sitemap exclusion.
- No-JS anchor indexes on About and both case studies.
- No broken internal links or anchors across all pages.
- Real 404 (`netlify.toml` rule plus `noindex` 404.html).
- jsdom tests:
  - Choosing a project hidden by a filter reveals it.
  - A filter can still hide the project named in the current hash. This was a bug I found and fixed during the browser checks.
  - Deep links are revealed.

**Lint:** `npm run lint` gives 10 problems (3 errors, 7 warnings), identical before and after this work. All are pre-existing, in shadcn `src/components/ui/*` and `tailwind.config.ts`. No new lint issues.

**Browser checks performed** (built site served locally, in the built-in Chromium browser):

| Check | Result |
|---|---|
| Direct deep link `/portfolio#npcs` and `#erased` | Pass. Lands under the header and filter bar; navigator shows "03 / 07 NPCs." |
| Selecting another project after scrolling deep (Previous from ERASED → ŌSAKA SIX) | Pass |
| Navigator with a filter active (Fashion & Campaigns, then choose THE COUNTER.) | Pass. Filter resets to All Work |
| Back / Forward between chosen projects | Pass. Passive scrolling adds no history entries |
| Mobile menu: open, focus inside, Escape, focus returns, scroll kept, no horizontal overflow at 375px | Pass |
| Homepage wordmark reveal, header becomes solid, layout shift 0 | Pass |
| WebGL fallback (WebGL disabled in the page) | Pass. SVG orb shown, navigation still works |
| Film thumbnails | Pass. All 5 reel links on /motion point to verified URLs with `target=_blank` |
| Enquiry routing `/?interest=film#contact` | Pass. "Film / Motion" preselected, lands below the header. Form **not submitted** |
| Mobile THE INDEX. pill and bottom sheet (opens, list, Next, closes, navigates) | Pass, after fixing a bug where the pill was positioned at the top |
| Console errors on the pages visited | None |

**Not performed:**
- Reduced-motion emulation in a browser. The code paths were checked, but the browser tool can't emulate `prefers-reduced-motion`.
- iPhone Safari, desktop Safari and real touch devices. Only Chromium with mobile emulation was used.
- Keyboard-only Tab traversal of the whole page. Focus handling was checked for the menu and sheet.
- The live Netlify deploy of this branch.

## 14. Remaining tasks for the Motion archive

- Add the Dè Tha Dol? intro, teaser and model reels once you approve a poster for each.
- Add HEAVY DUTY REMASTER and ŌSAKA SIX motion, if published, with direct URLs.
- Add TikTok or other platform versions as `versions` on the existing records.
- Confirm durations, and consider a "Reels and TikToks" shelf once there are entries.
- Add THE COUNTER. and NPCs. teasers only after release.
- When the archive is ready: switch `/motion` to `index, follow` (it will then enter the sitemap automatically), add VideoObject structured data and an `llms.txt` entry.
- Review the existing Heavy Duty and Ōsaka Six copy for a stronger campaign narrative (wording to be approved).
- **Outside this brief, flagged:** the homepage Case Studies card still says "world-class visuals".

## 15. Commit, branch and push

See the commit on `second-pass-review` (SHA given in the delivery message). It is pushed to `origin/second-pass-review`, with no force push and no merge into `main`.

Whether this push triggers a Netlify deploy depends on the site's branch-deploy settings, which I can't see from here. By default Netlify builds only the production branch (`main`) and deploy previews for pull requests, so production is unaffected until `main` changes.
