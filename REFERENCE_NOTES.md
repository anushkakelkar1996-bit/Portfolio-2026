# Reference notes: jennwchoi.com

Observed on 2026-10-08 in a 1024 x 768 browser viewport. Values come from
`getComputedStyle` on the live page and from the shipped stylesheet
(`/assets/site.css?v=84`). Anything marked **[unverified]** I could not
confirm directly.

These notes are for studying structure and restraint. Nothing here is copied
into the build. The last section lists every value I changed on purpose.

## Pages checked

- `/#work` (landing + work grid)
- `/about.html`
- `/play.html`

## Fonts

Loaded from Google Fonts in one stylesheet request:
`Crimson Pro` (300 to 600, italic 300/400), `IBM Plex Sans` (300 to 600),
`VT323`.

| Role | Family | Observed |
| --- | --- | --- |
| Name (h1) | Crimson Pro | 34px, weight 300, line-height 35.7px, tracking -0.34px |
| About headline | Crimson Pro | 36px, weight 400, line-height 42.5px, tracking -0.01em |
| Section h2 (Play/About) | Crimson Pro | 28px, weight 400 |
| Body | IBM Plex Sans | 15px, weight 400, line-height 23.25px (1.55), tracking -0.3px on `<body>` |
| Role line | IBM Plex Sans | 14px, weight 400 |
| Positioning line | IBM Plex Sans | 13.5px, weight 300 |
| Nav items | IBM Plex Sans | 13px, weight 400 |
| Nav group labels ("Sections", "Links") | IBM Plex Sans | 11px, weight 500, uppercase, tracking 0.66px |
| Card titles | IBM Plex Sans | 15px, weight 400 |
| Card years | IBM Plex Sans | 14px |
| About prose | IBM Plex Sans | 16px, weight 300, line-height 1.65 |
| Footer, captions | System mono stack (`SF Mono, Fira Code, Monaco, Consolas`) | 10.5 to 11px |
| Chat bubble | VT323 | 17px |

Pattern: serif only for the name and big headings, sans for everything else,
mono for small machine-like text. Very small sizes throughout (13 to 15px).

## Colors (from `:root` in site.css)

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#ffffff` | page background |
| `--ink` | `#1a1815` | primary text |
| `--muted` | `#8a857d` | secondary text, nav items |
| `--faint` | `#b7b2aa` | labels, footer |
| `--line` | `#e7e2d9` | hairlines |
| `--text-body` | `#4a463f` | long-form prose |
| `--text-secondary` | `#6b665e` | secondary prose |
| `--accent` / `--garden` | `#4a7c59` | links that act, ASCII garden, focus rings |
| `--accent-deep` | `#2f5a3c` | accent hover |
| `--panel` | `#f0efeb` | chat panel |
| Landing threshold bg | `#f5f3e9` | behind the video |

Note: `--muted #8a857d` on white is roughly 3.6:1, below WCAG AA for body
text. I am not carrying that over.

## Layout and spacing

- Page shell: CSS grid, `grid-template-columns: var(--sidebar-w) minmax(0, 1fr)`.
- `--sidebar-w: clamp(240px, 22vw, 312px)`, `--gutter: 32px`,
  `--edge: 20px` page padding, `--page-max: 1712px` container cap.
- Sidebar is `position: sticky; top: calc(var(--head-h) + 12px)`, with
  `--head-h: 70px` (62px under 900px). Sidebar holds name, role, positioning
  line, nav, an ASCII garden, and a small footer.
- Work: two-column masonry, `grid-template-columns: 1fr 1fr; gap: 16px`.
  Collapses to one column at `max-width: 600px`. Cards are thumbnails with a
  title and year underneath; thumbnail aspect ratio is set per card.
- One UI radius: `--r: 4px`. Media stays square.
- About column: `max-width: 1000px`, `padding: 64px 0 320px`, `gap: 64px`
  between blocks. Prose capped at `655px`, paragraphs 28px apart.
- Section spacing on Play/About: `margin-top: 72px`.
- Page footer: `margin-top: 130px`.
- Breakpoints used: 600, 700, 720, 900, 1320px, plus `(hover: none)` and
  `(pointer: fine)`.

## Nav

- `<nav aria-label="Sections">` with two groups, each with a small uppercase
  label: **Sections** (`01. Work`, `02. Play`, `03. About Me`) and **Links**
  (`04. Email`, `05. LinkedIn`, `06. GitHub`, `07. Resume`). Numbering
  continues across groups. Numbers have a trailing period and use
  `font-variant-numeric: tabular-nums`.
- Each link is a 3-column grid: `26px 1fr auto` (number, label, arrow).
- Two different arrow icons as `<img>` SVGs: `arrow-forward.svg` (16 x 16) for
  internal links, `arrow-external.svg` (8.67 x 8.67, a small diagonal) for
  external links.
- Hover: text goes from muted to ink, arrow nudges `translate(2px, 0)`.
  Both transition at `.15s ease`.
- Focus: `outline: 2px solid` green, `outline-offset: 3px`, 4px radius.

## Hover and transition behavior

- Cards: `transition: transform .18s ease`. On hover the thumbnail media
  scales to `1.015`. Highlight "pills" fade and slide in from
  `translateY(-6px)` at `.22s ease`. A hover title fades in on the
  thumbnail. Same reveal is triggered by `:focus-visible`.
- Chat panel slides in at `0.55s cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Landing mark hover: `scale(1.04)` at `.3s cubic-bezier(.2, .7, .2, 1)`.
- `prefers-reduced-motion: reduce` turns off card transforms, the photo
  rail drift, pill transitions, and smooth scroll.

## Background video

- Not behind the intro text. It is a separate full-screen "threshold" at the
  top of the landing page (`.shade`, `height: 100dvh`). A monogram sits
  centered on it and fills with ink; the page then scrolls past to the
  sidebar + grid. This differs slightly from how my prompt describes it.
- `<video autoplay loop muted playsinline preload="auto" aria-hidden="true">`
  with a `.webp` poster, `object-fit: cover`, absolutely positioned inside a
  `position: sticky; height: 100dvh; overflow: clip` stage.
- Grain: a `::after` overlay using an inline SVG `feTurbulence`
  (`baseFrequency 0.85`, `numOctaves 3`, rect opacity 0.22), tiled at
  140px, `opacity: .5`, `mix-blend-mode: overlay`. Comment in the CSS says
  it hides video compression blocking.
- Reduced motion: video hidden, poster image used as a static background.
  Returning visitors within a day skip the threshold entirely
  (`.intro-skip`). **[unverified]** how "within a day" is stored; I did not
  inspect `landing.js`.

## Footer and ownership signal

- Page footer, bottom-left, spans the full grid: mono 11px, faint color,
  text "©2026 Designed and coded by [name]!".
- A second, smaller sidebar footer (mono 10.5px) sits under the nav.

## Chat persona

- A small dark bubble (`#17150f`, VT323 17px, white text) is attached to an
  ASCII character in the sidebar, absolutely positioned near the nav.
- Clicking opens a fixed right-side panel, `width: 360px` (`100vw` under
  720px), `background: #f0efeb`, with suggestion chips (13px, weight 300,
  white background, shadow on hover).
- Present on landing, About, and Play.

## About page

- Headline is a single playful first-person sentence in Crimson Pro 36px.
- Photo rail: 280px squares (220px under 900px), 8px gap, drifting sideways
  on a 60s linear loop, paused on hover/focus, static under reduced motion.
  Each photo has a mono 10.5px caption under it, 7px gap.

## Play page

- Same sidebar shell. Two-column card grid (348px columns at this viewport),
  8 cards, 3 of them with video. One featured card spans both columns.

## What I could not verify

- Exact easing/timing of the monogram fill and the threshold-to-content
  scroll (driven by JS in `landing.js`, not read).
- Chat panel behavior beyond its CSS (driven by `panel.js`, not read).
- Mobile layout below 600px was read from the CSS media queries only, not
  observed in a narrow viewport.

## Values I deliberately changed for my site

Structure (threshold, sticky sidebar, numbered index, two-column card grid,
top-bar clock) is intentionally close to the reference, per the brief.
Everything visual inside that structure is changed:

| Reference | Mine | Why |
| --- | --- | --- |
| White `#ffffff` background | Paper `#F1EBDD` | Warm, from my palette |
| Ink `#1a1815` | Ink `#2A2620` | Warmer, browner |
| Muted `#8a857d` (about 3.6:1) | Muted `#6A6155` (5.1:1) | Hers fails AA; mine passes |
| Green accent `#4a7c59` | Moss `#5E6B4A` | My palette. Both are greens, but mine is olive and duller |
| Crimson Pro serif | Newsreader | Different face, softer optical sizes, real italic |
| IBM Plex Sans body | No sans. Newsreader for body | Text-first, bookish, and one fewer font to load |
| System mono stack | DM Mono | Softer, rounder mono that suits the warm mood |
| Numbers `01.` with period | `01` without period | Small but intentional difference |
| Arrow nudge `2px` sideways at 150ms | Internal arrow 3px sideways, external arrow 2px diagonal, 200ms | Different motion and timing |
| Sticky sidebar `clamp(240px, 22vw, 312px)`, 32px gutter | `clamp(15rem, 24vw, 20rem)`, 48px gutter, name and positioning sit above a hairline | Same idea, different proportion and grouping |
| Threshold: looping video, "JC" mark filling with ink | Threshold: CSS light gradient (no video yet), my own "Ak" set in Newsreader italic, "Scroll" cue | Her mark, video, and fill animation are hers |
| Top bar: logo left, "New York, 4:17:50 PM" sans with seconds | Monogram left, city and time in uppercase DM Mono, minutes only | Calmer, and the clock is one line to delete |
| Grain around 11% effective, overlay blend | Grain about 6%, multiply blend on the light threshold, coarser noise | Fainter, per my brief |
| Card grid gap 16px, thumbnail scales to 1.015 on hover | Gap 20px, thumbnail does not scale; title turns moss | Different hover signal |
| Hover pills: white 92%, 13px sans, slide from -6px at .22s | Paper 95%, 12px uppercase mono, slide from -4px at 250ms | Different type, color, motion |
| Footer "Designed and coded by [name]!" | "Designed and coded by Ak" plus last-updated stamp | No exclamation, adds a build stamp |
| Ant character standing on the sidebar hairline | Five poppy silhouettes (my case study marker) on the hairline | Mine, and ties the sidebar to the case studies |
| Photo rail of 280px squares drifting on a 60s loop | Static grid of squares, 8px gap, mono captions | Calmer, no motion needed |
| Chat persona | None in Phase 1 | Out of scope |

---

# Reference notes: jaimec.co (phase 2, white direction)

Observed on 2026-10-08 at 1280 x 800 with `getComputedStyle` and a live
hover. Built in Framer (19 `data-framer-appear` elements drive the
entrance motion; hover states are Framer variants, so exact timings are
**[unverified]**).

## What I measured

| Thing | Value |
| --- | --- |
| Page background | `#FAFAFA` |
| Tile background | `#F2F2F2` (80% opacity), radius 20px |
| Grid | Centered 912px column, two 444px square tiles, 24px gap; some 210px half tiles and a 444 x 210 wide tile |
| Floating artifacts | White cards, radius 8 to 24px, shadow `0 0 0 6px rgb(255 255 255 / .75)` plus `0 0 50px -10px rgb(0 0 0 / .1)` |
| Type | Geist throughout. Name and intro 18px; tile titles 16px; tile subtitles 14px in `#5C5C5C`; nav 15px weight 500 |
| Text color | `#141414` |
| Nav | Small centered pill: Home, About |
| Intro actions | Two pills: "Email me", "About" |
| Hover | The artifact grows slightly and its annotation callouts disappear; a round arrow button sits bottom-left |
| Extras | Yellow rotated sticky note for Contact, a lanyard ID card, inline company logos in the intro |

## What I deliberately changed

| Reference | Mine | Why |
| --- | --- | --- |
| Geist | DM Sans, plus Newsreader italic for one word per headline | Not his face; the italic word is my signature |
| `#FAFAFA` page, `#F2F2F2` tiles | `#FCFCFB` chalk, `#F3F3F1` stone (warmer) | Warm whites, my palette |
| Blue links `#006AD4` | Moss `#5E6B4A` as the only accent | My palette |
| 20px tile radius, 24px gap, 912px column | 24px radius, 20px gap, 928px column | Different proportions |
| White 6px ring plus 50px glow on artifacts | 1px hairline plus two-layer drop shadow that deepens on hover | Reads as lifted rather than outlined |
| Hover: artifact grows, callouts vanish | Hover: cursor-following light, artifact lifts, callouts drift outward, arrow turns from up-right to right | My own set of details |
| Real product screenshots | Placeholder wireframe artifacts (desktop, phone, panel) | Until my real images exist |
| Nav: Home, About | Ak mark plus a pill with a sliding highlight: Work, Play, About; progressive blur behind it | Detail, and Play needs a home |
| "Email me" is a mailto link | Copies the address and morphs to "Copied" with a self-drawing check | Micro-interaction |
| Sticky note, lanyard, company logos | None | His signatures |
| Case studies | My six-part template, poppy progress pill, CSS reading-progress line | Mine |
