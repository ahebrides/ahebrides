# Portfolio extension: AILLEURS., THE COUNTER., NPCs.

Status: implemented on branch `phase-2-about-portfolio` and verified locally. **Not committed, not pushed, not deployed.**

## 1. Files created or modified

**Created**
- `src/components/portfolio/FeatureLayout.tsx`: a long-form, chaptered layout. Each chapter uses one of nine compositions: split, split-reverse, full, pair, trio, sequence, film, lists, words. Images sit in "justified rows", so a square, a portrait and a widescreen frame share one height without being cropped.
- `src/assets/portfolio/{ailleurs,counter,npcs}/*.jpg`: 25 selected assets, each in a large and a small (`-sm`) rendition for `srcset`. 11.8 MB in total.
- `public/media/ailleurs-film-poster.jpg`: the film thumbnail for structured data.
- `docs/review/portfolio-extension/*.jpg`: 11 desktop and 5 mobile review screenshots. These are untracked; delete them or commit them, as you prefer.

**Modified**
- `src/data/portfolio.ts`:
  - New fields: chapters, subtitle, tagline, classification, facts, disclaimer, relevance heading, plus responsive image fields.
  - New status: "In production".
  - New entries for AILLEURS., THE COUNTER. and NPCs.
  - Published projects renumbered 01 to 06 in display order.
- `src/components/portfolio/ProjectParts.tsx`:
  - Responsive `srcset` and focus points on images.
  - Header shows classification, subtitle and tagline.
  - Notes show the specification list, the relevance heading and the disclaimer.
  - The film "Watch" label moved to the top corner so it no longer covers poster text.
- `src/components/portfolio/ProjectSection.tsx`: adds the `feature` layout.
- `src/pages/Portfolio.tsx`: completed work comes first, with AILLEURS. leading. A new "Original Projects" group follows, with THE COUNTER. and then NPCs. as full sections.
- `src/pages/About.tsx`:
  - Chapter 05 statuses corrected: THE COUNTER. is "In development" and NPCs. is "In production".
  - Chapter 03 gains an AILLEURS. link.
- `src/index.css`: `.as-written` utility, so "NPCs." keeps its own casing inside uppercase display type.
- `src/lib/seo.ts`: the portfolio meta description now mentions AILLEURS. Structured data picks up the new projects and the AILLEURS. `VideoObject` automatically.
- `public/llms.txt`: AILLEURS. entry, corrected statuses, and the NPCs. independence note.
- `src/test/seoPrerender.test.ts`: a new regression test, plus updated About status assertions.

**Unchanged:** prerender script, routing, `netlify.toml`, `robots.txt`, sitemap generation, 404 handling, case study pages, homepage.

## 2. AILLEURS.
- Placed first in the portfolio, as Project 01, a completed project.
- Header reads "ARTTEESHOW. × MILOO_INSIDE" with the tagline "An artwork. A character. A city."
- It has six chapters:
  1. **The original artistic vision.** Miloo's physical collage, credited, with the note "It is not AI-generated."
  2. **From collage to cinema.** The White product mockup beside a Carmine Red worn close-up.
  3. **One character. One wardrobe. Real places.** Bir-Hakeim, the Line 6 carriage with the Eiffel Tower, the apartment window.
  4. **The completed fashion film.** Poster linking to the released Instagram reel. No autoplay and no video download.
  5. **Editorial campaign and release.** White (kitchen), Carmine Red (café, Jardin du Luxembourg).
  6. **Project outcomes.** Delivered and Results lists, including "More than 6,700 organic Instagram views on the film (as of 2 December 2026)".
- The garment specification appears only in the notes: 260GSM, oversized drop-shoulder fit, White and Carmine Red, limited to 100 pieces.
- Professional framing: "For artists, brands and directors". The call to action leads to the enquiry form with "Film / Motion" preselected.

## 3. THE COUNTER.
- Header: "An A.HEBRIDES. Original Series", "Behind every service, there's another story.", status **In development**.
- Full-bleed hero: the woman standing alone in the rain, seen through the window. This is the most character-led still.
- Five chapters:
  1. Series overview.
  2. "Written from the other side of the counter", with the themes in large type: Ambition, Loyalty, Exhaustion, Gossip, Politics, Betrayal, Compromise.
  3. Human contradiction, not stereotypes, over the warm interior and cold street still.
  4. Character and visual development, with the title treatment.
  5. Cinematic production approach, with the kitchen-pass still and "Established" and "In development now" lists.
- The section states plainly: "No pilot, teaser or episode has been released. No funding or partnerships have been secured."
- No plot twists, character names, screenplay material or release dates appear anywhere.

## 4. NPCs.
- Header: "An A.HEBRIDES. Original Mini-Series", "Episode 001: Grand Theft Apparel.", status **In production**.
- Hero: the wide ARTTEESHOW. boutique frame on Key Lento's main street.
- Chapter 01 explains the continuity achievement and shows the aerial establishing plate.
- Chapter 02, "Arriving in Key Lento", is a numbered, horizontally scrolling sequence of five frames: from the air, the causeway, the recurring vehicle, main street, the boutique.
- Chapter 03, Episode 001, shows Mission start next to the patrol continuity plate. It states that the episode has not been released.
- Chapter 04 is the status lists.
- A small-print disclaimer says NPCs. is independent and not affiliated with, endorsed by or connected to any game publisher or franchise, and is not a playable game.
- No franchise names appear anywhere. The source file was named "Leonida Keys…", so I renamed it `aerial-establishing.jpg`.

## 5. Assets selected for each placement

All of these came from your Downloads, `Documents/ArtTeeShow Master File/Ailleurs` or the Desktop. I opened every one to check it before placing it.

| Placement | Source file | Notes |
|---|---|---|
| AILLEURS. hero | `Downloads/ailleurs-paris-metro.webp` | 2000px, focus kept on face |
| Original artwork | `ArtTeeShow Master File/Ailleurs/ailleurs-collage.jpg` | Scan of Miloo's physical collage on textured paper |
| White garment | `Downloads/Unisex Heavyweight Boxy T-Shirt_mockups_20261109/ailleurs-tee-mockup.png` | Product mockup |
| Carmine Red garment | `Downloads/Cloud-Head Graphic Tee and Book.png` | |
| Bir-Hakeim | `Downloads/Paris-Metro-Station-Photo.jpg` | |
| Métro interior | `Downloads/ailleurs-tee-metro-eiffel-tower.jpg` | |
| Apartment | `Downloads/Parisian Morning Coffee by the Window.png` | |
| White kitchen | `ArtTeeShow Master File/Ailleurs/Sunlit Morning Coffee in the Kitchen.png` | |
| Café | `Downloads/Cozy Parisian Café Portrait.png` | |
| Jardin du Luxembourg | `Downloads/Looking Up in the Luxembourg Gardens.png` | |
| Film poster | `Downloads/Ailleurs Torn Cloud Poster.png` | Contains no dates |
| COUNTER hero | `Downloads/the-counter-rain-scene.png` | Cropped to 2:1 |
| COUNTER café | `Downloads/the-counter-main-character-cafe-scene.png` | Cropped to 2:1, removing a burned-in video-player "Play" label |
| COUNTER warm/cold | `Desktop/the-counter-warm-cold-lighting.png` | Cropped to 2:1 |
| COUNTER kitchen | `Downloads/the-counter-chef-kitchen.png` | Cropped to 2:1, removing a player bar at the top edge |
| COUNTER title treatment | `Downloads/Warm Café Counter Poster.png` | **Left text column cropped off**, because it read "COMING 2026", "2 PART SERIES PREMIERE" and "AI STUDIOS" |
| NPCs. hero | `Downloads/ARTTEESHOW Key Lento boutique 16x9 reframe.png` | |
| Aerial establishing | `Downloads/Leonida Keys aerial master establishing plate 9x16.png` | Renamed |
| From the air | `Downloads/Key Lento Vertical Aerial Master Plate.png` | |
| Causeway | `Downloads/Causeway crossing — blue donk heading into the Keys.png` | |
| Recurring vehicle | `Downloads/Blue Sedan Across the Coastal Bridge.png` | |
| Main street | `Downloads/Key Lento main commercial street — blue donk heading toward marina.png` | |
| Boutique | `Downloads/ARTTEESHOW Key Lento boutique storefront fixed window display.png` | |
| Mission start | `Downloads/Mission start — approved storefront swapped in.png` | |
| Continuity plate | `Downloads/Episode 002 continuity plate — cars on the road.png` | Captioned without the episode number |

The AILLEURS. film links to `instagram.com/art_tee_show/reel/DgXBpxvIFoI`. I confirmed it on the public post page: caption "What if a piece of art could step out of the frame…", labelled "AI content", Paris. The other AILLEURS. reel in your theme, `DgPetXLIsO0`, is the "teaser lands Sunday" announcement, so I did not use it.

**Reviewed and deliberately not used**
- `Cloud Head Collage Figure.png`: it looks like a generated recreation of the collage being held by a hand. Using it would undermine "not AI-generated".
- `Collage-Emily-Geirnaert-Ailleurs.png`: a clean print file. Its filename may contain the artist's real name, which I did not publish.
- `counter-editorial-cover.jpg`: reads "FALL 2025" and "COMING THIS FALL".
- `Cinematic Triptych_ Counter, Ailleurs, NPCs-1.png`: not inspected in detail and not requested.

## 6. Missing or unresolved assets
- **The AILLEURS. film file and its duration.** The film is linked, not embedded or self-hosted, because no approved local video file or verified duration was available. `VideoObject` therefore has no duration or upload date.
- **The Carmine Red product mockup.** Carmine Red is shown through editorial imagery only. No Carmine mockup was found locally.
- **An NPCs. title image.** None was found, so the hero is the strongest production frame instead.
- **THE COUNTER. teaser and character names.** Nothing was published, as instructed.
- **A Miloo artist profile.** Only the Instagram handle is linked.

## 7. Content assumptions needing your approval
1. **"Limited to 100 pieces."** Your brief says this. The 30 November launch package describes "100 white tees" and a White-only release. Is the edition 100 in total, or 100 per colourway?
2. **"Initial sales across both colourways."** Published exactly as you supplied it.
3. **"6,700 organic Instagram views as of 2 December 2026."** Published as supplied, with its date.
4. **The 2027 development target for THE COUNTER.** I left it out entirely to avoid stating any release year. Tell me if you want "Development currently targeting 2027" added.
5. **The AILLEURS. copy.** Lines such as "Locations were researched rather than invented" and "sound design built on authentic Métro ambience" restate your brief. "Labelled as such on release" reflects the Instagram "AI content" label.
6. **Renumbering.** Published projects now read 01 AILLEURS., 02 Heavy Duty, 03 Ōsaka Six, 04 Dè Tha Dol?, 05 THE COUNTER., 06 NPCs.
7. **Miloo's credit.** It reads "Miloo (@miloo_inside)" and links to her Instagram.

## 8. Technical validation
- `npm run build` ✅. Prerender still writes the 5 routes, `404.html` and a 5-URL sitemap.
- `npx vitest run` ✅. 20 of 20 pass, including a new test covering the AILLEURS. credit, film URL and colourways; the COUNTER status line; the NPCs. disclaimer; and the absence of obsolete dates or franchise names.
- `tsc` ✅. `eslint` reports no new issues; its 2 errors are pre-existing in shadcn `ui/command.tsx` and `ui/textarea.tsx`.
- HTTP checks on the built site: `/`, `/about`, `/portfolio` and both case studies return 200. An unknown path returns 404.
- Browser checks:
  - 43 portfolio images load, none broken, and there are no console or hydration errors.
  - The filter works for all five categories.
  - No horizontal overflow at 390, 768, 820, 1024 and 1440px. I fixed two overflows found at tablet width during this check.

## 9. Remaining issues
- Image weight: the portfolio adds 11.8 MB of JPEGs to the repo. Phones get the `-sm` versions through `srcset`, but the largest files are still around 1 MB (the NPCs. hero is 1.0 MB). WebP or AVIF would roughly halve this; no converter is installed locally.
- Old project images (Heavy Duty, Ōsaka Six, Dè Tha Dol?) have no `srcset` yet. That is out of scope for this pass.
- I only tested in Chromium. Safari and real phones are untested.
- The Instagram link was checked logged out; Instagram may ask some visitors to sign in.

## 10. Recommendations for the second pass
- Convert all portfolio media to AVIF or WebP with `<picture>`, and add `srcset` to the earlier projects.
- Self-host or embed the AILLEURS. film, with a poster, captions and a transcript, once an approved file and its duration are available.
- Bring Heavy Duty, Ōsaka Six and Dè Tha Dol? onto the chaptered `feature` layout, so all six projects share the same depth and rhythm.
- Add a Carmine Red mockup, an NPCs. title card, and a COUNTER teaser once released.
- Consider dedicated pages (`/portfolio/ailleurs`, `/portfolio/the-counter`) now that these sections are long-form. The data already supports it.
- Review the order of the original projects and the page length on mobile. THE COUNTER. and NPCs. together are now a long scroll.
