# /ui-ux implementation checklist

Source: `docs/DESIGN.md`. Each item was ticked after verification in source code, `contrast-check.py`, `vite build`, and live browser QA on `http://127.0.0.1:5174/ui-ux`.
Legend: `[ ]` todo, `[x]` done and verified.

## Foundation
- [x] F1. Dark only (`html.ux-root`, `#0E0F12`), no theme toggle, no light styles shipped
- [x] F2. Tokens: ink / surface / raised / hairline / control-border / text / text-body / text-meta, yellow + on-yellow
- [x] F3. Project tokens (base + highlight) for Resumeez (`#0F1B3D`/`#7DAEE9`), Kompas (`#2A1408`/`#FF9842`), Recipeez (`#062A26`/`#4FD1C5`), scoped to their own slide and panel
- [x] F4. Bricolage Grotesque Variable (display) + Hanken Grotesk Variable (body), self-hosted via `@fontsource-variable/*`, `font-display: swap`
- [x] F5. Radius scale 4 / 16 / 0; shadow only on the hero tile (`.ux-tile`); no glow, glass, grids, status dots
- [x] F6. Spacing scale 4..120 (`--s-1`..`--s-9`) with deliberate variation between sections
- [x] F7. Global `cursor: pointer` on controls, `not-allowed` on disabled, `:focus-visible` 2px yellow ring
- [x] F8. `prefers-reduced-motion` removes all transitions/animations and disables hero autoplay
- [x] F9. Contrast verified with `contrast-check.py` for every text pair (>= 4.78:1) and interactive boundary (>= 3.24:1)

## 0. Top bar
- [x] T1. Name as text (`Adib Aulia`), no generated logo
- [x] T2. Links: Work (`#work`), Case studies (`#cases`), Contact (`#contact`), Main portfolio (to `/`)
- [x] T3. Mobile menu button with `aria-expanded`, `Escape` closes and returns focus to trigger
- [x] T4. Every nav target exists and scrolls/navigates cleanly (neutralized main-portfolio global `header`/`nav`/`footer` CSS bleed)

## 1. Hero
- [x] H1. Asymmetric desk layout: portrait on left pointing across into text + skills & credentials panel on right
- [x] H2. High-res `adib-1.png` (5.5 MB) and `adib-2.png` (5.1 MB) resized to retina WebP (`960x1219` 86.6 KB & `960x1179` 80.0 KB)
- [x] H3. Smooth 5 s opacity fade-in / fade-out transition between `adib-1.webp` and `adib-2.webp` (no `Next highlight` button, no pose-tag, no Resumeez result card in hero)
- [x] H4. Portrait frame itself is an accessible pause/resume `<button aria-pressed>` (satisfies R-39 without adding extra UI chrome below the photo)
- [x] H5. Always-visible `Design & Research` and `Frontend & Mobile` skill pillars + `Industry experience`, `Education`, and `Testing & architecture` credentials (replaces `.ux-tile`, never hidden behind a drawer)
- [x] H6. First photo `<img>` with `width="960"` `height="1219"`, `fetchpriority="high"`, preloaded, not lazy; shown at max 430 CSS px, flush-anchored to bottom of frame
- [x] H7. Copy: H1 name, role line, supporting line; primary `See the Resumeez case study`, secondary `Browse projects` & `Contact me`
- [x] H8. No eyebrow pill, no arrows on every button

## 2. Work slides (#work)
- [x] W1. One full-viewport slide per project in its project color
- [x] W2. Smooth slide-left / slide-right horizontal track (`580ms`) + `transition.css` (`transition-style/transition.wipes.min.css`) directional `in:wipe:left` / `in:wipe:right` + swipe/drag, `ArrowLeft` / `ArrowRight` keys, `Previous` / `Next` buttons, `01 / 03` index with yellow sweep
- [x] W3. Vertical scroll never hijacked (`touch-action: pan-y`)
- [x] W4. Page background (`--page-bg`) crossfades to the active project base while `#work` is in view
- [x] W5. Slide content: name, pitch, role + team, cover image, `Read the case study` (jumps to and opens first panel layer)
- [x] W6. `aria-roledescription="carousel"`, slides announce `n of 3`, inactive slides `inert` and `aria-hidden="true"`
- [x] W7. Headline `Bricolage Grotesque Variable` width axis shifts (`wdth` 76 -> 100) as the slide becomes active
- [x] W8. Pitches match `docs/DESIGN.md` verbatim

## 3. Case studies (#cases)
- [x] C1. One full-bleed panel per project in its own color
- [x] C2. Closed state: name, role, stack, three-part summary (Problem / What I did / Result), real external links
- [x] C3. Layers per project match `docs/DESIGN.md`, each `<button aria-expanded>` controlling a `role="region"`
- [x] C4. Smooth CSS Grid `0fr -> 1fr` + `translate3d(0, -16px, 0)` slide-down drawer animation on every `Read layer` / `Close layer` toggle (`460ms`, no `max-height` hack)
- [x] C5. URL hash per layer (`#resumeez-testing`, `#kompas-research`, etc.), opens automatically on direct load and hash navigation
- [x] C6. Resumeez metrics trimmed strictly to sourced figures (`83.4%` UAT, `69.83` SUS, `18 / 18` QA)
- [x] C7. Images: `loading="lazy"`, intrinsic dimensions + `aspect-ratio`, descriptive `alt`, loading text status, error text fallback + retry button
- [x] C8. Links: Resumeez live Firebase app; Kompas Figma prototype; Recipeez GitHub APK release + Figma prototype (all 4 verified)
- [x] C9. Diagonal yellow sweep underline animates across the open layer header

## 4. Contact (#contact)
- [x] K1. Same structure: direct links (Email, WhatsApp, LinkedIn, GitHub) + EmailJS form
- [x] K2. Copy rewritten in plain first-person prose, zero buzzwords
- [x] K3. Idle / sending / success / error states announced with text prefixes (`Sending:`, `Sent:`, `Not sent:`), never color alone
- [x] K4. Visible `<label htmlFor>`, honest placeholders (`Your name`, `email@example.com`, `Drop your message here...`), helpful field-level error text

## Removed
- [x] X1. 99 Group spotlight and tabs removed from `/ui-ux`
- [x] X2. Old light-mode tokens and theme toggle removed from `/ui-ux`

## Performance
- [x] P1. All 12 portraits, covers, and case-study boards converted to WebP (`16 KB` portraits, `76–157 KB` boards) with `width` and `height` set
- [x] P2. Hero photo (`adib-1.webp`) preloaded with `fetchpriority="high"`, never lazy
- [x] P3. PostHog analytics stays deferred; zero unmeasured Lighthouse or Web Vitals numbers claimed

## Copy
- [x] V1. Zero em dashes (`—`) or en dashes (`–`) anywhere in `/ui-ux` code, copy, or CSS
- [x] V2. Zero AI buzzwords (`seamless`, `elevate`, `unlock`, `journey`, `powerful`, etc.) and zero generic CTAs
- [x] V3. Every fact, metric, persona, and stack item traceable to `docs/ui-ux-portfolio-case-studies.md`

## Verification
- [x] Q1. `npm run build` passes cleanly in ~820ms with zero errors
- [x] Q2. Page served on `http://127.0.0.1:5174/ui-ux` and verified in browser with zero console errors
- [x] Q3. Element-by-element interactive click-through recorded across top bar, hero, carousel, case-study layers, deep links, and contact form validation
- [x] Q4. Mobile breakpoint (`375x812`) and 200%-zoom equivalent (`640x400`) verified with zero horizontal overflow and all 35 interactive tap targets `>= 44px`
- [x] Q5. Keyboard-only pass verified (`Tab` order with 2px yellow `:focus-visible` ring, `ArrowLeft`/`ArrowRight` slides, `Enter`/`Space` toggles, `Escape` closes mobile menu and returns focus)
- [x] Q6. antislop Delivery Gate (+ UI, Human, and Copywriting skill checklists) run and passed with zero failures
