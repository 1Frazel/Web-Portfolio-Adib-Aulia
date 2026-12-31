# DESIGN.md: /ui-ux revamp

Scope: the `/ui-ux` route only. The main portfolio is not touched.
Status: direction agreed in conversation on 2026-12-31. Items marked **[OPEN]** still need an answer from Adib.

## Design Read

Reading this as: a design-job portfolio for recruiters and design leads, in an expressive editorial style where each project carries its own color. Dial: **ENERGY 3 / RHYTHM 3 / MOTION 2.5** (purposeful choreography, no ambient loops).

Who reads it and how:
- **Recruiter, about 30 seconds:** needs name, role, three projects, one real result, a way to get in touch. Every case study has to make sense when it's closed.
- **Design lead, 5+ minutes:** needs the process: problem, decisions, testing, reflection. Opened layer by layer.

## Core idea: the travelling project card

Each project is one object that changes shape as the visitor moves down the page:

1. **Hero:** a small "latest work" tile (Resumeez).
2. **Overview:** the same tile grows into a full-screen slide.
3. **Case study:** the slide opens into an expandable panel in that project's colors.

Reason: the visitor follows one object, so the page reads as one story rather than stacked template sections.

## Theme

- **Dark only. No toggle.** Agreed with Adib.
- Reason: the three project colors (navy, orange, teal) and the yellow accent come through much stronger on a dark base, and the page is built to show off visual work.
- No light-mode styles get shipped, so there is no second theme to break.

## Palette

Neutrals (not counted as core colors):

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0E0F12` | page background |
| `--surface` | `#17191E` | panels, cards |
| `--raised` | `#21242B` | hover and active surfaces |
| `--hairline` | `#2E323A` | dividers |
| `--text` | `#F2EFE8` | headings, primary text (warm off-white, softer than pure white for long reading) |
| `--text-body` | `#BDB8AE` | body copy |
| `--text-meta` | `#948F86` | metadata, captions |

Personal accent (the one deliberate accent):

| Token | Value | Use |
|---|---|---|
| `--yellow` | `#F4CE14` | primary button fill, the photo wipe, the active slide index, the focus ring. Nowhere else. |
| `--on-yellow` | `#0E0F12` | text on yellow |

Reason for yellow: it's the shirt color in both hero photos, so the accent comes from the person, not from a template. It also never collides with Kompas orange.

Project colors (each one appears only inside its own project's slide and panel, never two on screen together):

| Project | Panel base | Highlight (text-safe on base) | Source |
|---|---|---|---|
| Resumeez | `#0F1B3D` | `#7DAEE9` | navy from the case study deck |
| Kompas.com | `#2A1408` | `#FF9842` | Kompas orange |
| Recipeez | `#062A26` | `#4FD1C5` | teal from the case study deck |

So any single screen shows neutrals + yellow + at most one project color, which keeps it within R-29.
All text pairs get run through a contrast checker during the build. Any pair under 4.5:1 (or 3:1 for large text) gets adjusted before delivery.

## Typography

- **Display: Bricolage Grotesque** (variable: weight, width, optical size). Reason: lots of character at large sizes, and its width axis lets headlines widen a little as a slide comes into view, so the motion comes from the type itself rather than added effects.
- **Body: Hanken Grotesk.** Reason: calm and very readable for long case-study text, and it doesn't compete with the display face.
- Both are self-hosted, subset to Latin, `font-display: swap`, so they don't block render or shift the layout.
- No monospace headings, no wide-tracked uppercase labels.

## Identity motif

**The yellow sweep.** One diagonal yellow band, used for three things only:
1. It wipes between the two hero photos.
2. It marks the active slide in the overview index.
3. It underlines the open layer inside a case study.

It's the same gesture each time, so it reads as Adib's mark rather than decoration.

## Shape, elevation, spacing

- Radius: 4px for controls, 16px for the hero photo frame and slides, 0 for full-bleed panels. Variation follows hierarchy.
- Shadow: only on the hero project tile (it sits above the hero surface and can be picked up). Everything else is flat.
- No glow, no glassmorphism, no background grids, no decorative status dots.
- Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 72 / 120. Sections use different steps on purpose: tight inside panels, generous between chapters.

## Page journey

### 0. Top bar
- Name as text on the left (no generated logo).
- Links: `Work` (#work), `Case studies` (#cases), `Contact` (#contact), `Main portfolio` (back to `/`).
- On mobile: a menu button with `aria-expanded`, closes with Escape, focus goes back to the trigger.

### 1. Hero: the desk
Layout: asymmetric. Photo on one side, text on the other, the changing card where the pointing finger aims.

Photo swap, synced with the card:

| State | Photo | Card content |
|---|---|---|
| A | `adib-1.png` (pointing) | **Latest work: Resumeez.** One-line pitch, real screenshot thumbnail, link to its case study. |
| B | `adib-2.png` (fist) | **Result: Resumeez.** "83.4% of 30 testers agreed it helped them build a structured, ATS-ready CV. SUS score 69.83, above the 68 benchmark." |

- Switches every ~6 s with the yellow sweep.
- Pauses on hover and focus inside the hero. Visible pause/play button (motion longer than 5 s, R-39).
- `prefers-reduced-motion`: stays on state A, no automatic switching. The pause button becomes a manual "next" button.
- The first photo is an `<img>` with `width`/`height`, `fetchpriority="high"`, never lazy.
- Photos are about 430px wide, so they're shown at no more than ~430 CSS px. **[OPEN]** Higher-res originals would look sharper on retina screens.

Copy (draft, for approval):
- H1: **Muhammad Adib Aulia Nurkhafif**
- Role line: UI/UX designer who also builds what he designs.
- Supporting line: "I design interfaces, then put them in front of real people to find where they break."
- Primary button: **See the Resumeez case study**. Secondary link: **Contact me**.
- No eyebrow pill, no arrow on every button.

### 2. Work: full-screen project slides (#work)
- One slide per project, each filling the viewport and using its project color.
- Changing projects: swipe or drag, arrow keys when the carousel has focus, "Previous / Next" buttons, and the `01 / 03` index (yellow sweep on the active number).
- Vertical scroll is never hijacked. Scrolling always moves down the page.
- The page background shifts to the active project's base color during the transition.
- Each slide: project name (display type), one-line pitch, role and team, the cover image, and **Read the case study**, which jumps to and opens that project's panel.
- The carousel is a labelled region (`aria-roledescription="carousel"`), each slide announces "1 of 3", and non-visible slides are inert.

Slide pitches (rewritten from the case study source, no new facts):
- **Resumeez:** "A resume builder and ATS checker that tells students why a section passes or fails."
- **Kompas.com:** "A calmer reading flow for Indonesia's news portal, without removing the ads that fund it."
- **Recipeez:** "An Android recipe finder that starts from what's already in your fridge."

### 3. Case studies: layered panels (#cases)
One panel per project, styled in its own project color.

**Closed state (what the recruiter sees):** project name, role, stack, a three-line summary (problem / what I did / result), and the project's real links.

**Open state:** four layers, each opens on its own:

| Project | Layers |
|---|---|
| Resumeez | Problem, Decisions (7-step wizard, explainable scoring states), Testing (UAT 83.4% of 30, SUS 69.83, 18/18 black-box tests, three fixes from testing), Reflection |
| Kompas.com | Research (3 interviews: Janice, Aisha, Anton; the social-media-to-Kompas reading habit), Structure (sitemap, task flow, ad zoning), Redesign (homepage, article page), Reflection |
| Recipeez | Discovery (audit of 5 apps), Flows (dual search, meal planner), Mobile UI (3-tab recipe detail, cookbook), Build (12-week solo Android build, offline + error states), Reflection |

- Each layer is a native `<button aria-expanded>` controlling a region. Height is animated with real measured height, not a max-height hack.
- The URL updates to `#resumeez-testing` etc., so any layer can be linked directly and opens on load.
- The "Resumeez at a Glance" list of 14 items is cut down to the figures that have sources (83.4% UAT, SUS 69.83, 18/18 QA).
- Images: real screenshots from `src/assets/ui-ux/`, lazy-loaded (they're below the fold), each with dimensions and a proper `alt`, with a sized placeholder while loading and a text fallback if one fails.

Links per project:
- Resumeez: Live web app (`https://portfolio-thesis.firebaseapp.com/`).
- Kompas.com: Figma prototype (`https://www.figma.com/proto/O7oRbA6cNiRxGkXuKVX9bB/Kompas-Wireframe-by-Adib-Aulia?node-id=1-2&p=f&t=OcjlrlyIwd5DUlij-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2&show-proto-sidebar=1`).
- Recipeez: Early access APK on GitHub (`https://github.com/1Frazel/Recipeez/releases/tag/v0.0.1-alpha`) and Figma prototype (`https://www.figma.com/proto/k3CICS4F5GYnR0f3elBDGt/Recipeez-UI-Mockup?node-id=37-2&p=f&t=hcedQNNFzDes10JI-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A4`).

### 4. Contact (#contact)
- Same structure as the current page: existing EmailJS form and links.
- Text rewritten. Form keeps its idle / sending / success / error states, each field has a visible label, errors explain how to fix the input.

### Removed from /ui-ux
- 99 Group production spotlight and its tabs (it already lives on the main portfolio).

## Motion map

| Moment | Motion | Purpose |
|---|---|---|
| Hero load | photo and H1 settle in once, ~500 ms | sets the focal point, runs one time |
| Hero state switch | yellow sweep, photo and card swap together | shows the pose and the card belong together |
| Hero tile click | tile grows into the Resumeez slide (shared-element transition) | shows the tile and the slide are the same project |
| Slide change | slides move with the drag, background color crossfades, headline width shifts | confirms which project is active |
| Case study layer open | measured height + content fade, yellow underline sweeps to the open layer | shows where the new content came from |
| Hover / press | small lift on the hero tile only, color and underline changes elsewhere | affordance |

Not used: fade-up on every block, floating elements, endless pulses, scroll-jacking, parallax for its own sake.
Under `prefers-reduced-motion: reduce`, every transition becomes an instant state change, and nothing moves on its own.

Implementation: Hand-built FLIP Web Animations API transition for the hero-tile-to-slide shared-element morph, pointer-captured horizontal drag/swipe gestures on the overview track, and measured `scrollHeight` transitions on case-study layers (no animation library dependency added; Swiper kept out of `/ui-ux`).

## Performance

- Cover images are currently 1.4 to 2.6 MB PNGs. Convert them to WebP/AVIF at the size they're shown, with width and height set.
- Hero photo is the LCP image: preloaded, not lazy.
- Analytics (PostHog) stays deferred.
- No performance numbers are claimed unless they're measured.

## Copy voice

- First person, plain and specific. Short sentences.
- Facts come only from `docs/ui-ux-portfolio-case-studies.md` and Adib. Nothing is invented.
- No em dashes, no buzzwords (seamless, elevate, unlock, journey), no "Learn more / Explore" buttons.
- Buttons name the action: "See the Resumeez case study", "Open the live app", "Send message".
