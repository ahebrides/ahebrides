# A.HEBRIDES. Phase II: About & Portfolio delivery report

Status: implemented locally and verified. **Not committed, not pushed, not deployed.** Nothing goes live until Laurent approves.

---

## A. Implementation summary

### Pages implemented
| Route | File | Notes |
|---|---|---|
| `/about` | `src/pages/About.tsx` | Editorial founder profile, chapters 00 to 07, first person |
| `/portfolio` | `src/pages/Portfolio.tsx` | Selected works, data-driven, category filter, project index |

Both pages are prerendered to `dist/about.html` and `dist/portfolio.html` by the existing prerender script, without changing it. Netlify serves them at `/about` and `/portfolio`, the same way it already serves the case studies.

### Components and modules created
| File | Purpose |
|---|---|
| `src/data/portfolio.ts` | Typed project content model (all fields in brief section 9), categories, statuses, `enquiryHref()` helper |
| `src/components/portfolio/ProjectSection.tsx` | Four editorial compositions: `collection`, `series`, `film`, `notes` |
| `src/components/portfolio/ProjectParts.tsx` | `MediaFrame`, `FilmPoster`, `StatusBadge`, `ProjectHeader`, `ProjectNotes` |
| `src/components/SiteNav.tsx` | Shared site navigation (bar and hero-overlay variants) |
| `src/components/EnquiryCta.tsx` | `EnquiryLink`, `PrimaryCta`, `SecondaryCta` |
| `src/hooks/useScrollToHash.ts` | Scrolls to `#anchor` after client-side navigation, otherwise to the top |

### Files modified
| File | Change |
|---|---|
| `src/App.tsx` | Registered `/about` and `/portfolio` above the catch-all |
| `src/lib/seo.ts` | Added the About and Portfolio route metadata, plus the `Person`, `AboutPage`, `CollectionPage`/`ItemList`/`CreativeWork`/`VideoObject` and `BreadcrumbList` schema. The organisation's `founder` now points to the Person `@id`, and `ogType` accepts `profile`. |
| `src/pages/Index.tsx` | Site nav overlaid on the hero; hash scrolling |
| `src/components/FooterSection.tsx` | New "Explore" column: About, Portfolio, both case studies, Services, Start a project |
| `src/components/ContactSection.tsx` | Reads `?interest=` to preselect the project type. Adds the project types Collection Campaign, Film / Motion, Website / E-commerce and AI Solutions. Sends an `enquirySource` field with each submission. |
| `public/llms.txt` | Founder section (with the factual corrections), portfolio section |
| `src/test/seoPrerender.test.ts` | Seven new regression tests (see D) |
| `public/og/about.jpg`, `public/og/portfolio.jpg`, `public/media/*` | Copies of existing repo images, served at stable URLs for social cards and structured data |

**Not touched:** both case study pages, `scripts/prerender.mjs`, `netlify.toml` (the 404 rule is unchanged), `robots.txt` (the split between search and training crawlers is unchanged), `SeoHead.tsx`, `entry-server.tsx` and `main.tsx`.

### Navigation changes
- The site had no global nav: the homepage had none, and the case studies had their own "Back to Home" bars. I added a single `SiteNav` in the same type style as those bars (uppercase, tracked, muted). It links to Home, About, Portfolio, Case Studies (`/#work`), Services (`/#services`) and Contact (`/#contact`).
- It is used on the homepage (overlaid on the hero), `/about` and `/portfolio`. On mobile the link row scrolls sideways, with no hamburger menu, so it works without JavaScript.
- The case study pages keep their existing bars. They reach About and Portfolio through the new footer "Explore" column, so their page content is unchanged.

### Design decisions
- **Same design system:** Inter 900 uppercase display type, mono annotations, the `bg-secondary` and `bg-background` alternation, `gap-px bg-border` grids, the accent rule and `fade-in-section` with reduced-motion support. No new colours, gradients or glassmorphism.
- **Rhythm through layout:**
  - Heavy Duty is a full-bleed hero, then a sticky notes column beside staggered portraits, then a contact-sheet strip.
  - Ōsaka Six is a series chapter with the artist named at display size.
  - Dè Tha Dol? is film-led, with the 9:16 film kept vertical.
  - THE COUNTER. and NPCs. are a quieter text-only pair.
- **Media:** every image keeps its native aspect ratio. Width, height and `aspect-ratio` are set to avoid layout shift, and images are lazy-loaded. No video is embedded or autoplayed. The film poster links to where the film is actually published (Instagram), so the page downloads no video at all.
- **Filter:** the server render always shows "All Work", so crawlers get every project. The client filter only toggles `hidden`. The buttons are real `<button aria-pressed>` elements, and a live region announces the project count.

### Commercial conversion improvements
- Every published project ends with a "For your business" note and a contextual call to action:
  - "Develop your next collection campaign"
  - "Have a campaign in mind?"
  - "Let's discuss your project"
  - "Talk about a narrative film"
  - "Explore branded entertainment"
- Those calls to action link to `/?interest=<key>#contact`. The form scrolls into view with the matching project type already selected. `enquirySource` arrives in the Web3Forms email, so you can see which page produced each enquiry.
- The About page's capability blocks each carry their own "Discuss this" link (film, web or AI).
- Both pages close with an invitation: About has **LET'S BUILD SOMETHING.** and **EXPLORE MY WORK.** The portfolio has **START A PROJECT.**
- The portfolio links to both case studies through "Explore the creative process". The About page links to artteeshow.com, both case studies and the relevant portfolio anchors.

---

## B. Editorial summary

### About narrative (as published)
- **00 · Founder / Creative Director / AI Filmmaker.** *A different kind of creative journey.* French-born creative director, filmmaker and independent entrepreneur in Stornoway. After 25 years in hospitality, he built A.HEBRIDES. as a practice where art, storytelling, technology and business exist together. Uses the existing portrait `founder.jpg`.
- **01 · Before the Studio.** *Twenty-five years on the other side of the counter.* Around 25 years in hospitality, much of it in management, and around 15 years in the UK. Six lessons are linked to client work: reading people, pressure, competing priorities, holding the standard, operational reality, and experience over product.
- **02 · A History of Making Things.** *Curiosity came before the technology.* DCMarvelFr ("an early independent creative project") and Brekky Backpack ("a travel and backpacking project"). Deliberately kept short.
- **03 · ARTTEESHOW.** *Art you can wear.* Original artwork, artist collaborations, heavyweight garments and limited releases. It is described as both a business and a test bed, and the copy states plainly that it is Laurent's own brand, not a client. Links to artteeshow.com, CS001, CS002, `#heavy-duty-remaster` and `#osaka-six`.
- **04 · The Birth of A.HEBRIDES.** *From creative experiments to practical solutions.* The page says the technology is chosen to fit the problem. Four capabilities are listed: creative production, digital experiences, AI business solutions, and creative and AI consultancy. A note says AI services are offered as prototypes and scoped integrations.
- **05 · Beyond Advertising.** *Stories worth telling.* THE COUNTER. and NPCs., each labelled "Status: In development".
- **06 · The Outer Hebrides.** *Based here. Working everywhere.* Stornoway, UK and international work, and an explicit "no office in London or Paris". No address. Uses `luskentyre.jpeg`.
- **07 · Work With Me.** The closing invitation and both calls to action.

### Published portfolio sections
| # | Project | Status shown | Credits shown | Related |
|---|---|---|---|---|
| 01 | HEAVY DUTY REMASTER | Released | none | CS001, artteeshow.com |
| 02 | ŌSAKA SIX | Released | Original artwork: **Kazuhiro Miyagawa**; Creative direction & campaign: Laurent B., A.HEBRIDES.; Label: ARTTEESHOW. | none |
| 04 | DÈ THA DOL? | Released | none | CS002, artteeshow.com/pages/de-tha-dol, Instagram film |
| 07 | THE COUNTER. | In development ("No film has been released.") | none | none |
| 08 | NPCs. | In development ("No episodes have been released.") | none | none |

These are modelled but **not published**, because no genuine assets exist in the repo:
- 03 ERASED
- 05 IT'S A STEAL.
- 06 AILLEURS. (scheduled for 1 December 2026; there is no Case Study 003 link)

None of them is rendered, linked, put in structured data or listed in `llms.txt`. A test enforces this.

### Details needing Laurent's confirmation
1. **Ōsaka Six asset attribution.** I identified the Ōsaka Six images from what they show: six collage tees on a rail in a Japanese shopfront, the grey collage tee in street and store shots, and the burgundy and navy tees from that same rail. The repo labelled them only "ARTTEESHOW. campaign", and Case Study 001 calls the rack photo "full collection on rack". Please confirm all four images belong to Ōsaka Six.
2. **Heavy Duty asset attribution.** The van, castle and packaging images clearly show the Heavy Duty heart. The **white ARTTEESHOW. logo tee** and the **rain-alley pixel-face tee** are my assumption. Please confirm they belong to Heavy Duty, or tell me where they should go.
3. **`ats-osaka.png`** is a poster reading "OSAKA SIX: 006 REMAINS" on a sweatshirt with the same collage. Is this Ōsaka Six 006, or ERASED? I left it unpublished.
4. **Founder portrait.** I reused the existing `founder.jpg` (the homepage "Studio" photo). Please confirm it is an approved, authentic portrait for the About page and for structured data (`public/media/laurent-b-portrait.jpg`).
5. **Person schema facts.** These come straight from the brief: `birthPlace: France`, `homeLocation: Stornoway`, `jobTitle: Founder & Creative Director`, and `sameAs` set to the LinkedIn URL already used on the site only. ARTTEESHOW.'s Instagram and X accounts are attached to ARTTEESHOW., not to Laurent personally.
6. **llms.txt correction line.** It states that Laurent B. and A.HEBRIDES. "have no association with podcasts, NFTs or Web3 ventures". The brief describes those associations as inaccurate. Please confirm you want that stated explicitly.
7. **Heavy Duty "eight tees"** is taken from the brief. No year is shown on any project, because none was confirmed.
8. **Dè Tha Dol? film publication date** is unknown, so `uploadDate` is omitted from `VideoObject`.

---

## C. Asset inventory

Legend: ✅ used · ◻️ available but not used · ❌ missing

### 01 Heavy Duty Remaster
- ✅ `ats-hero.jpg`, the 4K van hero (also `og/case-study-artteeshow.jpg`)
- ✅ `ats-heavyduty.jpg`, an alternate van frame (contact sheet)
- ✅ `ats-castle.jpg`
- ✅ `ats-white-tee.jpg` (attribution to confirm)
- ✅ `ats-rain.jpg` (attribution to confirm)
- ✅ `ats-pack-1.jpg` and `ats-pack-2.jpg`
- ❌ Collection film or clips
- ❌ Individual flat or ghost shots of all eight garments
- ❌ A list of the eight design names

### 02 Ōsaka Six
- ✅ `ats-rack.jpg` (also `og/portfolio.jpg`)
- ✅ `ats-osaka.jpg` (street)
- ✅ `artteeshow-1.jpeg` (store)
- ✅ `artteeshow-2.jpg` (interior)
- ✅ `artteeshow-3.jpg` (still life)
- ◻️ `ats-osaka.png` (the "006 Remains" poster; see question 3)
- ◻️ `artteeshow-2.png` and `artteeshow-3.png`, uncompressed duplicates of the JPGs (2.8MB and 1.3MB). They are not bundled because nothing imports them.
- ❌ Campaign film or clips
- ❌ Confirmed titles or numbering for the six designs
- ❌ Images of the original artworks, with Kazuhiro Miyagawa's approval
- ❌ Artist profile URL

### 03 ERASED (not published)
- ❌ Campaign imagery
- ❌ Released footage, plus its URL and poster
- ❌ Garment details
- ❌ Confirmation of whether `ats-osaka.png` belongs here

### 04 Dè Tha Dol?
- ✅ `dtd/film-cover.jpg` (film poster, also `media/de-tha-dol-film-cover.jpg`)
- ✅ `dtd/hero-poster.jpg`
- ✅ `dtd/film-still-kitchen.jpg`
- ✅ `dtd/film-still-road.jpg`
- ✅ `dtd/model-reel.jpg`
- ✅ `dtd/product-flatlay.jpg`
- ✅ `dtd/motion-pass-typography.jpg`
- ✅ Instagram reel URL (published)
- ◻️ Kept in the case study only: `model-tee`, `plate-wall`, `plate-road`, `hang-tag`, `proto-*`, `remaster-live`, `motion-workflow`, `motion-pass-scale`
- ❌ Film upload date
- ❌ Transcript or caption text (needed for an accessible transcript)
- ❌ The 24-second motion piece as a video file or URL

### 05 IT'S A STEAL. (not published)
- ❌ Released campaign film URL and poster
- ❌ Selected stills
- ❌ Approved performance figures, if any are to be quoted

### 06 AILLEURS. (not published until after 1 December 2026)
- ❌ Published short film URL and poster
- ❌ Approved editorial imagery
- ❌ Miloo's approval of the credit wording
- ❌ Case Study 003

I noticed files on the Desktop named `ailleurs-coming-soon-*.jpg`. I did not use them: they are outside the repo and not marked as approved.

### 07 THE COUNTER. (published as text only)
- ❌ Teaser
- ❌ Character studies
- ❌ Concept and visual development images, plus which of them may be shown publicly

### 08 NPCs. (published as text only)
- ❌ Released episodes or clips (or confirmation that there are none)
- ❌ Concept material, with what is released and what is in progress marked

### About page
- ✅ `founder.jpg`
- ✅ `luskentyre.jpeg`
- ✅ `ats-castle.jpg`
- ✅ `artteeshow-2.jpg`
- ❌ Authentic photos from the hospitality years (chapter 01 is text-only for now)
- ❌ Anything from DCMarvelFr or Brekky Backpack: dates, a short description, a screenshot or a URL
- ❌ More authentic Outer Hebrides or studio photography

---

## D. Technical verification

| Check | Result |
|---|---|
| `npm run build` | ✅ Passes. Prerenders `/`, `/about`, `/portfolio`, both case studies and `/404`. |
| `npx vitest run` | ✅ 19 of 19 pass: the existing 12, plus 7 new ones |
| `tsc --noEmit` and `eslint` (on changed files) | ✅ Clean |
| Em dashes in new copy and metadata | ✅ None (house style) |
| Sitemap | ✅ 5 URLs: `/`, `/about`, `/portfolio` and both case studies |

**New tests** (in `src/test/seoPrerender.test.ts`):
- `about.html` and `portfolio.html` exist.
- `/about` without JS: the title, canonical, OG image, all chapter headings, the call-to-action links, and the `AboutPage` and `Person` schema are present. The words podcast, NFT and Web3 appear nowhere.
- `/portfolio` without JS: every published project anchor is present. No section is `hidden` in the server render. The artist credit, case study link, Instagram link and interest CTA are present, along with the `CollectionPage` and `VideoObject` schema.
- Unpublished projects never appear, and there is no Case Study 003 link.
- Every `og/` and `media/` URL in metadata and structured data exists in `dist/`.
- `llms.txt` lists both new pages.

**HTTP response inspection.** I served `dist/` with a small static server that mimics Netlify's `.html` resolution and its 404 rule:
- `/`, `/about`, `/portfolio`, `/case-study/artteeshow` and `/case-study/de-tha-dol` return **200**.
- `/nope` and `/about/x` return **404** with `404.html`.
- Running `curl` on `/about` returns the full biography text in the HTML.
- `/portfolio` returns all five project anchors. Its JSON-LD parses to `ProfessionalService`, `CollectionPage` (an `ItemList` of 5 `CreativeWork` items with accurate `creativeWorkStatus`) and `BreadcrumbList`. Dè Tha Dol? carries a `VideoObject` with name, description, thumbnail, URL, `PT34S` and creator.

**Browser checks** (built site, 1440px, 768px and 375px):
- No console errors or hydration warnings on `/about`, `/portfolio` or `/`.
- No horizontal overflow at any width.
- All 18 portfolio images load, with none broken.
- The filter works for all five categories, with correct `aria-pressed`.
- Deep links (`/portfolio#osaka-six`) land on the section below the sticky filter.
- A project CTA leads to `/?interest=film#contact`: the form scrolls into view and "Film / Motion" is preselected.
- The case study "START A PROJECT" button still reaches the form.

**Performance**
- No new dependencies.
- No video files were added. The only public additions are copies of existing JPGs, about 1.5MB in total, and none is loaded by the pages.
- All below-the-fold images are lazy and sized.
- HTML weight: `about.html` is 30KB and `portfolio.html` is 47KB.

**Limitations**
- The enquiry form was not submitted for real, to avoid sending a test email to the live inbox. The new `enquirySource` field is untested end to end.
- The sticky notes column on Heavy Duty only applies at desktop width.
- I tested in the app's Chromium browser only: no Safari or Firefox, and no real devices.
- Structured data has not been run through Google's Rich Results Test, which needs the deployed URL.
- `og/about.jpg` is a near-square portrait, not 1.91:1, so some platforms will crop it.

---

## E. Next steps

These are proposals, not implemented.

1. **Future projects:** add an entry to `PORTFOLIO_PROJECTS` and set `published: true` once the assets exist. Layout, anchor, index, filter, structured data and `llms.txt` coverage (manual) follow from the data. ERASED, IT'S A STEAL. and AILLEURS. are already modelled.
2. **Dedicated project pages:** the `slug` is designed to become `/portfolio/<slug>`. Add one route, a page that renders `ProjectSection` plus long-form content, and an entry in `ROUTE_SEO_LIST`. The prerender and sitemap pick it up automatically.
3. **Service pages:** the About capability blocks and the contact `interest` keys (`film`, `campaign`, `collection`, `web`, `ai`) map one to one onto future `/services/*` pages.
4. **AI solutions and working demos:** a `/lab` or `/ai` section where each demo is a portfolio-style entry with status "prototype". This keeps the line between demonstrated work and offered services honest.
5. **Case Study 003 (AILLEURS.):** after the 1 December 2026 release, add the page, then set `caseStudy` on the AILLEURS. entry and publish it.
6. **Enquiry qualification and tracking:**
   - Optionally add `enquirySource` to the hidden Netlify form in `index.html` if Netlify Forms is used again.
   - Add a privacy-friendly analytics event on CTA clicks.
   - Consider a "timeline" field alongside the budget.
7. **Transcripts:** add a transcript for the Dè Tha Dol? film once the caption text is supplied.
