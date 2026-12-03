# A.HEBRIDES. Immersive global navigation: EXPLORE THE STUDIO.

Branch: `immersive-navigation` (from `main` at `ddb07a9`). Committed locally only: not pushed, not merged, not deployed.

## 1. What replaced what

- **Removed:** the persistent chapter navigator previously called THE INDEX.
  - Files deleted: `TheIndex.tsx`, `IndexOrb.tsx`, `orbScene.ts`.
  - Removed from Portfolio, About and both case studies. The Portfolio filter bar gets its project count back.
- **Removed:** the low-contrast desktop link row and the old full-screen link list in `SiteNav`, plus `src/data/navigation.ts`.
- **New:** a minimal fixed header (`SiteNav`) with a **MENU** control that opens **EXPLORE THE STUDIO.** (`src/components/nav/ExploreOverlay.tsx`).
- **New:** a single navigation registry (`src/data/siteNavigation.ts`), used by the overlay, the footer and the Services section.
- **New:** `/the-index`, a holding page for the future project THE INDEX., marked coming soon, `noindex, follow` and kept out of the sitemap.
- **Kept:** the prerendered "Contents" anchor lists on About and both case studies. They are the no-JavaScript route to each chapter.

## 2. Research applied

I worked from the published guidance in the brief, applied from what I already know of those sources. I did not re-fetch the pages in this session.

- **NN/g mega menus:** everything grouped and visible at once, large targets, and no hover-only reveals.
- **W3C modal dialog:** the menu has a name, focus is placed and contained inside it, Escape closes it, focus is restored afterwards, and the page behind is inert.
- **W3C disclosure navigation (hybrid):** a real link to each page sits beside a separate button that only expands, so neither one has to guess the visitor's intent. No `role="menu"`.
- **Radix Dialog:** used for the dialog mechanics. Its Overlay carries the scroll lock.
- **Three.js manual, rendering on demand:** frames are drawn only during a transition or while the tilt eases.
- **Three.js manual, responsive:** the drawing buffer is resized with a ResizeObserver, and the pixel ratio is capped at 1.5.
- **Three.js manual, cleanup:** textures are disposed when evicted or when the menu closes. The canvas is detached when the menu closes, and the renderer's lists are cleared.

## 3. Header and trigger

- **Fixed header on every page**, including the case studies:
  - The wordmark keeps its homepage behaviour: it is revealed after the hero, with no layout shift.
  - From 1024px wide there are two quick links: **Portfolio** and **Start a project** (outlined).
  - **MENU** is always visible.
- **The icon:** two lines of unequal length. They even out on hover, and cross into an X as the overlay opens. The overlay's top bar mirrors the header, so MENU becomes CLOSE in the same place.
- **Contrast:** white type, with a dark gradient over the homepage photograph and a solid 90% black bar once scrolled.
- **Mobile:** wordmark and MENU only. No horizontal scrolling, no gestures, and safe-area padding.

## 4. The overlay

**Opening and closing**
- A top-down mask reveal of 380ms. Labels arrive in a short stagger, and the preview settles with depth.
- Everything is clickable from the first frame and nothing is queued.
- Closing is a 200ms fade.
- Reduced motion drops all of this to instant.

**Desktop: three areas**
1. **Destinations:** HOME, ABOUT, PORTFOLIO, MOTION, CASE STUDIES, SERVICES, THE INDEX, CONTACT.
   - Each label is a **button** (`aria-expanded`) that selects the destination without leaving the menu.
   - The current page is marked "● You are here".
   - Motion is badged "In construction" and The Index "Coming soon".
2. **Discover:** the selected destination's sections, projects or films.
   - Every row is a **link** to a real route or anchor.
   - Projects with chapters (AILLEURS., THE COUNTER., NPCs., ERASED) and both case studies have a separate **Chapters +** button that discloses their chapters in place, one at a time, with "Hide" and "← Back to all …" controls.
   - An explicit **Open page →** link sits beside the heading.
3. **Cinematic preview:**
   - Real project imagery.
   - Title, context and number, status, a short description.
   - A **Visit →** link, plus **Enquire →** for services.
   - Updated by hover or keyboard focus on any destination, item or chapter. Hover is never required, since selection and focus do the same.

**Below 1024px: a separate design, not a compressed desktop**
- A vertical accordion. Each destination has a 60px-tall expand button and a separate 52px **→** link that goes straight to the page.
- Projects expand into chapters, with a compact preview image and a Visit link.
- The overlay scrolls on its own, sized with `100dvh` and safe-area padding. The page behind is locked and keeps its position.

**Navigating**
- A link closes the menu and the router navigates.
- `useScrollToHash` then:
  - shows the target, after Portfolio resets its filter if the target was hidden;
  - places it below the header, with extra offset under the Portfolio filter bar;
  - moves focus to it, or to `<main>` for a new page.
- Back and Forward work. Dismissing the menu without choosing returns focus to MENU at the same scroll position.

## 5. Three.js preview

- **Scene:** one photographic plane in a perspective camera, with a small fragment shader (no post-processing).
  - **Image changes:** the outgoing frame pushes in and darkens while the incoming frame settles from a slight zoom behind a soft diagonal mask, with a faint cyan seam along the cut. It is intended to feel like a dissolve between two worlds (Paris to Key Lento, for example). The transition lasts 720ms.
  - **Pointer:** on desktop mice the plane tilts slightly towards the cursor, with a matching image drift.
- **Rapid changes:** a new selection interrupts the current transition instead of queueing behind it. Stale texture loads are ignored.
- **Loading:**
  - `previewStage.ts` is a separate chunk, imported only when the menu opens on a desktop-width, fine-pointer device with WebGL and without reduced motion.
  - The homepage's initial load never downloads it.
  - The normal `<img>` preview shows immediately and stays underneath as the fallback.
- **Resources:**
  - One renderer is reused across openings.
  - Textures use the small renditions (at most 1000px wide), with at most 6 cached.
  - The drawing buffer's pixel ratio is capped at 1.5.
  - Rendering happens only during transitions or tilt easing, and pauses while the tab is hidden.
  - The canvas is detached and textures disposed on close.
- **Context loss:** the plain image takes over. On restore, textures reload and WebGL returns. Tested.
- **Bundle:**
  - The Three.js chunk is 489 kB minified, 126 kB gzipped, and loads only on demand as above.
  - The main bundle is 520.7 kB minified, 155.2 kB gzipped. It was 515.5 kB minified (153.6 kB gzipped) after the second pass, so +5 kB (+1.6 kB gzipped). Radix Dialog was already in it.

## 6. Registry coverage

- **Home:** Contradiction, Selected Work, Services, The Work, The Studio, Contact. New anchors: `#contradiction`, `#studio`.
- **About:** all 7 chapters, using their existing ids.
- **Portfolio:** all 7 projects in editorial order, derived from `PUBLISHED_PROJECTS`, with statuses.
  - Chapters for AILLEURS., THE COUNTER., NPCs. and ERASED are derived from each project's `chapters`, using their existing `#slug-chapter` anchors.
  - Every project also gets a "Project overview" entry.
- **Motion:** all 5 films from the motion catalogue, with their category.
- **Case studies:** both, with all chapters (8 and 9).
- **Services:** the 4 actual services.
  - New anchors on each service card.
  - "Learn More" now links into the enquiry form with the interest preselected.
  - New enquiry keys `brand` → Brand Identity and `content` → Content. AI Influencer Deployment uses the general form, because there is no matching project type.
- **The Index:** coming soon.
- **Contact:** Start a project, and email.

Ids are unique, and every href is verified against the prerendered pages by a test.

## 7. THE INDEX. holding page (`/the-index`)

- **Copy:** "THE INDEX.", "A different way to explore the work.", "Films. Art. Ideas. Experiments. Connections.", "An evolving creative archive from A.HEBRIDES.", "COMING SOON." and a link to the Portfolio.
- **Visual:** a CSS-only abstract index of hairlines, one per published project. No Three.js.
- **Indexing:** prerendered, with `noindex, follow`, and excluded from the sitemap (still 5 URLs).

## 8. Validation

- `npm run build` passes. It prerenders 8 pages plus 404.
- `npm run test`: **48/48 pass** (7 files). New tests:
  - **Registry:** the eight destinations in order; the portfolio derived in order with AILLEURS.'s chapter list; statuses; the Motion catalogue reused; unique ids; every href and anchor exists in the built pages.
  - **Header:** a labelled MENU with `aria-haspopup="dialog"` and the quick links on every page; the old navigator no longer appears.
  - **`/the-index`:** content, noindex and sitemap exclusion.
  - **Overlay (jsdom):**
    - It is a named dialog.
    - Expand buttons change `aria-expanded` without navigating.
    - Projects appear in order, and chapters disclose.
    - A chapter link closes the menu and navigates.
    - The current page has `aria-current`, and every destination has a direct link.
- `npm run lint`: the same 10 existing problems (3 errors, 7 warnings in shadcn `ui/` files and `tailwind.config.ts`), none new.

**Browser checks performed** (built site, Chromium in the app's browser pane):
- Opened the menu deep inside /portfolio (on NPCs.):
  - it opened within 60ms with focus on the current destination;
  - the page behind was inert and scroll-locked;
  - Escape closed it, returning focus to MENU at the same scroll position.
- From /about, chose Portfolio, expanded ERASED and picked "The lookbook":
  - the menu closed and the route changed;
  - the target landed below the header and focus moved to it;
  - Back returned to /about at the same scroll position (2500px).
- Rapid hovering across all seven projects: the preview ended on the last one, with no console errors.
- Captured a frame mid-transition from Paris to Key Lento.
- Forced WebGL context loss: the image fallback took over and navigation still worked; after restore, WebGL returned.
- After closing, no canvas remains in the page.
- 45 real Tab presses kept focus inside the dialog, with a visible focus outline.
- **Mobile at 375px:**
  - no horizontal overflow, and Three.js was not loaded;
  - the Portfolio, AILLEURS. and chapters drill-down worked, and choosing "The completed fashion film" landed below the filter bar with focus on it;
  - every touch target was at least 44px, after enlarging the overlay's wordmark link.

**Fixed during testing**
- The scroll lock was missing, because Radix only locks with its Overlay.
- The destination labels wrapped at 1440px.
- The mobile badges pushed the labels sideways.
- Chapter headings landed under the Portfolio filter bar.
- Preview descriptions stopped at "ARTTEESHOW." because its full stop was read as the end of a sentence.
- A duplicate registry id: THE COUNTER. has its own "overview" chapter.

**Not performed**
- Safari (desktop or iOS) and real touch devices.
- A screen reader. Semantics were checked in the DOM and in tests only.
- Reduced motion emulated in a real browser. The code paths do skip WebGL and the animations.
- Browsing with JavaScript disabled. The prerendered HTML contains the header quick links, every destination in the footer and the Contents lists, but the MENU button itself does nothing without JavaScript.

## 9. Screenshots (`docs/review/immersive-navigation/`)

- **Desktop:** header with MENU, Portfolio with AILLEURS. chapters, the Paris-to-Key Lento transition mid-frame, NPCs. preview, Case Studies with Dè Tha Dol? chapters, Motion (ERASED film), About (after the context-loss restore), THE INDEX destination, and the `/the-index` page.
- **Mobile:** destinations, Portfolio expanded, and the AILLEURS. drill-down with its preview.

## 10. Notes and follow-ups

- The MENU control needs JavaScript. Without it, the header's Portfolio and Start a project links, the footer (every destination) and the in-page Contents lists remain.
- `useScrollToHash` already replaced the old 450ms second jump in the previous pass. It now also moves focus after in-app navigation.
- The brief asks for references to THE INDEX. as a chapter navigator to be updated. I updated the one in this repository (`docs/second-pass-report.md`, now marked superseded). Your master brief lives outside the repository, so it needs updating by hand.
