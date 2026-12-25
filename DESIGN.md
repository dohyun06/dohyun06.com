---
name: Dohyun Kim Portfolio
description: One loud blue field for the hero, then a quiet label-rail page; a single gradient system shared by light and dark.
colors:
  bg: "#FFFFFF"
  surface: "#F5F5F4"
  border: "#E7E5E4"
  text: "#18181B"
  muted: "#63636B"
  subtle: "#737379"
  accent: "#2F45FF"
  field-start: "#3449FF"
  field-mid: "#2F45FF"
  field-end: "#2839E0"
  name-end: "#E6E9FF"
  on-field: "#FFFFFF"
  on-field-muted: "rgb(255 255 255 / .92)"
  dark-bg: "#09090B"
  dark-surface: "#111114"
  dark-border: "rgb(255 255 255 / .08)"
  dark-text: "#EDEDEF"
  dark-muted: "#8B8B94"
  dark-subtle: "#7C7C86"
  dark-accent: "#8EA6FF"
  dark-field-start: "#131A42"
  dark-field-mid: "#0C1024"
  dark-field-end: "#08090F"
  dark-name-end: "#C3CCF5"
  dark-chip-muted: "#BCC2DD"
typography:
  display:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    fontSize: "clamp(4rem, 10.5vw, 9rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  role:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  closing:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  rail-heading:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  chip-figure:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  project-title:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  small:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  hero: "16px"
  chip: "12px"
  button: "10px"
  row: "8px"
  full: "9999px"
spacing:
  frame: "1120px"
  measure: "680px"
  rail: "160px"
  column-gap: "64px"
  gutter: "24px"
  section: "96px"
  bar: "56px"
  shell: "16px"
components:
  button-white:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.accent}"
    typography: "15px / 600"
    rounded: "{rounded.button}"
    height: "44px"
    padding: "0 20px"
  button-ghost:
    textColor: "#FFFFFF"
    border: "1px solid rgb(255 255 255 / .5)"
    rounded: "{rounded.button}"
    height: "44px"
  proof-chip:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.text}"
    rounded: "{rounded.chip}"
    size: "268px (min) x 108px"
    padding: "14px 16px"
---

# Design System: Dohyun Kim Portfolio

Source of truth for the CSS: `src/index.css`. The CV (`/cv`) does not use this system; see "CV" below.

## Overview

The page has one loud moment and then gets out of the way. The hero is a rounded blue field (inset 16px from the viewport) carrying the name, role, three actions and five proof cards with key results that can be picked up and thrown (a self-moving carousel on narrow screens). Everything after it is a calm document: a 160px label rail on the left with the section name, a 680px reading column on the right. Proof over adjectives: the cards and the project highlights carry real results from `src/data/content.ts`.

## Colors

All colors are CSS custom properties on `:root`, redefined under `:root[saved-theme="dark"]`. Components only use tokens, so dark mode is a token swap, not a second stylesheet.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#FFFFFF` | `#09090B` | page |
| `--surface` | `#F5F5F4` | `#111114` | hover fill behind icon buttons |
| `--border` | `#E7E5E4` | `rgb(255 255 255 / .08)` | row dividers, footer rule |
| `--text` | `#18181B` | `#EDEDEF` | headings, body emphasis |
| `--muted` | `#63636B` | `#8B8B94` | body copy, dates, labels (≥5.8:1) |
| `--subtle` | `#737379` | `#7C7C86` | org names, tags, footer (≥4.7:1 on bg only) |
| `--accent` | `#2F45FF` | `#8EA6FF` | figures, hover, focus ring, hairline start |

Contrast rules (checked in both themes):
- `--subtle` is for text on `--bg` only. Over the hovered row tint and spotlight it steps up to `--muted` so it stays above 4.5:1.
- `--on-field-muted` is white at .92, not lower: the bar's links sit on the hero glow, where .86 drops to 4.3:1.
- `--bar-veil` follows the top of the field in each theme (dark: `rgb(16 21 52 / .95)`).
- `--chip-track` is the empty part of a race bar: text at 10% in light, white at 14% in dark.
- Dark chips use `--chip-muted: #BCC2DD` and the dark accent so captions stay above 4.5:1 on the translucent chip.

### Gradient system

One gradient language, expressed through tokens, so it reads the same in both themes:
- **Field** (`--field-base`): 155deg linear, `#3449FF → #2F45FF → #2839E0` in light, `#131A42 → #0C1024 → #08090F` in dark, with a radial glow (`--field-glow`) at 85% 12% and the grain on top. The terrain's dots are `--field-dot`: white at .82 in light, `#8EA6FF` at .7 in dark.
- **Name**: the hero name is text-clipped from `--on-field` (40%) to `--name-end`.
- **Hairlines**: lists (`.stats`, `.projects`, `.timeline`, `.skills`) start with a 1px line that runs accent → 40% accent mixed into border (38%) → border (78%).
- **Washes**: `--tint` (row hover sweep, 90deg tint → transparent), `--spot` (pointer spotlight, 260px radial), `--wash-a` / `--wash-b` (two soft radials behind About where the field hands off to the page).
- **Grain**: an SVG fractal-noise data URI (`--grain`), black at 3.5% in light, white at 5% in dark, on the body and the field.

## Typography

Pretendard Variable (dynamic subset from jsDelivr), `word-break: keep-all` for Korean. Body 16px / 1.7. Hierarchy: hero name 4–9rem/800, role 28px/700, closing line 1.75–2.5rem/700, rail headings 24px/700, chip figure 22px/700 tabular, project title 18px/600, lead 17px, body 16px, small 14px, caption 13px/500. Numbers that change or align use `font-variant-numeric: tabular-nums` (`.num`).

## Layout

- Frame: 1120px max plus 24px gutters (20px under 720px).
- Hero: min-height `min(100svh - 32px, 860px)`, copy left, chips right in a 520px column (440px under 1100px). The five cards sit on a 2-column, 5-row zigzag tall enough (5 × 108px + 40px) that no two rows overlap, so a card may grow wider than 268px (236px under 1100px) when its words need it. At 900px and below they become one scroll-snap row that bleeds to the field's edge: exactly 3 cards, 2 at 720px and below, with position dots under it. Subgrid aligns label, figure and caption rows, so all cards share one height; figures are 18px there, 17px on phones, 15.5px at 351–380px. "Before →" and the result each wrap as a whole.
- Body rows: `grid-template-columns: 160px minmax(0, 680px)` with a 64px gap (120px / 40px under 960px; one column under 800px). Sections are 96px apart (64px under 720px).
- The top bar is fixed: transparent with white text over the field, then a blurred bar (`--bg` at 88%, `saturate(1.4) blur(10px)`, hairline bottom) once the field's bottom edge passes under it. The section nav hides under 800px; the KO/EN switch and theme toggle stay.

## Motion

Easing is one curve everywhere: `--ease: cubic-bezier(.2, .8, .2, 1)`.

| Effect | Timing | Where |
|---|---|---|
| Dot terrain | rolling waves (.15 / .19 / .24 rad/s) behind the hero, 1200ms fade-in, a 40px hill under a mouse; faint behind the copy; 72×31 dots, 44×24 at 70% opacity at 900px and below, ending above the position dots | `relief.ts`, `terrain.ts` |
| Hero copy rises in | 600ms, 120ms + i×80ms stagger | `.hero-copy > *` |
| Cards pop in | 500ms at 700ms + i×120ms | `.proofs li` |
| Cards drift at home | 11.5–15.5s loops of ≤3.5px / 5px, >900px only | `physics.ts` |
| Cards are thrown | >900px only; release velocity over the last 80ms (≤3200px/s), 0.7 bounce off the field's edges and each other, tilt ≤9°, spring home 1.5s after resting | `physics.ts`, `cards.ts` |
| Carousel | ≤900px only; one card every 6.5s in a 1.1s glide, turning around at the ends; stops for good on a sideways swipe or wheel, a tap or focus inside; pauses under a finger, off screen or in a hidden tab | `carousel.ts` |
| Speed race | two bars in real seconds on one shared scale on hover, keyboard focus or touch; only cards with `race`. In the carousel each plays once when its card is first fully visible, and replays on a 250ms press. The note is back 1.5s after the slow bar ends | `race.ts` |
| Chip figures count up | 600ms ease-out cubic, starting 800ms + i×120ms | `Hero.tsx` |
| Hero eases out on scroll | opacity → .35, -40px, scroll-driven `view()` timeline | `.hero-body` moves; `.hero-copy` and `.proof-dots` fade, the cards stay opaque |
| Reveal on scroll | 600ms fade + 12px rise, 70ms stagger capped at 6 | `motion.ts` |
| Hairline draw | `background-size` 0 → 100% over 900ms | `[data-line]` |
| Row hover | tint sweep 450ms, title nudges 2px, plus rotates 90deg | `.project summary` |
| Row spotlight | 260px radial following the pointer | `Projects.tsx` |
| Magnetic pull | ≤4px toward the pointer on `.btn`, `.mail`, `.p-link` | `motion.ts` |
| Expand | `::details-content` height 450ms, body rises 400ms, figures count up 700ms on first open | `.project` |
| Theme switch | view-transition crossfade 420ms | `Nav.tsx` |

Rules:
- Content never depends on motion to appear. Hidden reveal states are armed by script after render (`data-reveal`, `data-line`); without the script, or with reduced motion, everything is visible.
- Pointer effects (spotlight, magnetic pull) run only on fine pointers. Throwing works with touch too (tablets over 900px); `touch-action: pan-y pinch-zoom` leaves vertical swipes and zooming to the page.
- Card positions live outside React: the `li` holds the layout and the pop-in, `cards.ts` writes the transform of the `.chip` inside it. The loop stops while the hero is off screen. Crossing 900px tears one mode down and starts the other, so the carousel never carries a transform.
- The carousel writes `scrollLeft` on the row, with snapping off during a glide; `scrollIntoView` could move the page. There is one dot per reachable position, because the last cards share the end of the row.
- Opacity never sits on a parent of a card (`.hero-body`, `.proofs li`): it would cut the cards' `backdrop-filter` off from the terrain, and dots would show through the dark cards' text.
- `.hero` clips with `overflow: clip`; `hidden` would make it the scroller of the `view()` timeline and freeze the scroll-out.
- `prefers-reduced-motion: reduce` turns off every animation and transition, skips the count-ups and the view transition. The terrain is one static frame, cards stay still, the carousel only moves by hand, a race shows its final values at once, and links still work.

## Components

- **Top bar** (`Nav.tsx`): brand, section links with a gradient underline for the current section (IntersectionObserver), KO/EN as two `aria-pressed` buttons, a theme button.
- **Hero** (`Hero.tsx`): eyebrow, name (`h1`), role, sub line, two white buttons and a ghost button, proof card list (`proofs` in `content.ts`) with decorative carousel dots. Each card links to its project row (`#project-…`) and opens it; moving it 6px or more, or catching it in flight, is not a click.
- **Section** (`Section.tsx`): one body row, `h2` in the rail and content in the column.
- **About**: two paragraphs with bold marks and three stats.
- **Projects**: a list of native `<details>`; summary shows title, org, note and tags with a plus icon; the body shows the summary, highlights with figures, and the link.
- **Experience**: timeline rows (date | title + org); the education row is dimmed.
- **Skills**: a `<dl>` of rail-label rows.
- **Contact**: closing line, the email as a large underlined link, then a dotted link row.
- **Rich** (`Rich.tsx`, `src/rich.ts`): renders copy marks: `**x**` bold, `{{x}}` bold figure, `[[x]]` accent figure.

## Theme and language

- The theme is stored in `localStorage.theme` and set as `saved-theme` on `<html>` by an inline script in `index.html` before first paint, with the system preference as fallback (and followed live until the visitor chooses).
- Language comes from `localStorage["portfolio-lang"]`, else the browser language; `<html lang>` and the document title follow it.

## CV (/cv)

The CV is a plain document to submit. It uses its own Tailwind stylesheet (`src/cv.css`) and keeps its look independent of this system. It shares the content and strips the copy marks with `plain()`.

## Do's and Don'ts

Do:
- Add new colors as tokens with a light and a dark value, and check 4.5:1 for text in both.
- Put every visible string in `src/data/content.ts` with both languages.
- Keep figures traceable to a project highlight, or to the project owner (Ziggle's 10 s average).

Don't:
- Add a second loud surface; the field is the only one.
- Hide content until an animation runs.
- Add animation libraries; motion is CSS plus the small hooks in `motion.ts`.
