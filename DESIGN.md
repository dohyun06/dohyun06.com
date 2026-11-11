---
name: Dohyun Kim Portfolio
description: A plain, confident single-page portfolio drawn as one Seoul metro route.
colors:
  blue: "#0052a4"
  blue-dark: "#003f80"
  ink: "#111827"
  mute: "#4b5563"
  rule: "#e5e7eb"
  paper: "#ffffff"
  line-1: "#0052a4"
  line-2: "#00a84d"
  line-3: "#ef7c1c"
  line-4: "#00a5de"
  line-5: "#996cac"
  line-6: "#cd7c2f"
  line-5-ink: "#000000"
  night-paper: "#0d1424"
  night-ink: "#e5e9f0"
  night-mute: "#9ca6b5"
  night-rule: "#253045"
  night-blue: "#4d90e0"
  night-blue-hover: "#7aaeec"
  night-line-1: "#4d90e0"
  night-line-1-ink: "#0d1424"
typography:
  display:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "4.8rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.65
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "1.16rem"
    fontWeight: 400
    lineHeight: 1.65
  body-large:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  action:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.65
  control:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  meta:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "0.86rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 600
    lineHeight: 1.65
  badge:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 800
    lineHeight: 1.65
rounded:
  button: "8px"
  full: "9999px"
spacing:
  action-gap: "10px"
  gutter: "24px"
  route-step: "26px"
  project-gap: "32px"
  rail-station-gap: "44px"
  column-gap: "48px"
  section-compact: "56px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    typography: "{typography.action}"
    rounded: "{rounded.button}"
    padding: "9px 18px"
  button-primary-hover:
    backgroundColor: "{colors.blue-dark}"
    textColor: "{colors.paper}"
  button-secondary:
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.button}"
    padding: "9px 18px"
  line-chip:
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.full}"
    padding: "4px 12px 4px 4px"
  line-chip-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.control}"
    rounded: "{rounded.full}"
    padding: "4px 12px 4px 4px"
  line-badge:
    typography: "{typography.badge}"
    rounded: "{rounded.full}"
    size: "26px"
---

# Design System: Dohyun Kim Portfolio

## Overview

**Creative North Star: "The Page Is One Route"**

The portfolio reads like a clean metro diagram printed on white paper. A reader travels one line from the headline to the contact links, and every transit mark on the way stands for something real: a section, a technology, a project, a step in a career. Transit graphics are the only imagery in the system. There are no screenshots, illustrations, or background textures.

The density is that of a well-set document. Generous section padding and a narrow reading column leave room for hiring readers who scan quickly, while the projects list and stack map hold the detail for anyone who stays. Korean and English share one layout and one type family.

The system refuses the dark terminal portfolio and the bento card grid. Its dark theme is the same white page printed at night, not a different personality. Structure comes from hairline rules and whitespace, and colour comes from the real Seoul metro lines.

**Key Characteristics:**
- White ground, near-black ink, grey secondary text, and six Seoul metro line colours.
- One type family at every level, with weight doing most of the hierarchy work.
- Hairline dividers and no cards or shadows.
- Ring stations and numbered round line badges as the recurring signature.
- A scroll-filled route rail on desktop and a stack map where shared technologies become interchanges.

## Colors

A neutral document palette carries the page, and saturated metro colours appear only where they identify a line.

### Primary
- **Route Blue** (#0052a4): Filled primary actions, the rail's scroll fill, the experience timeline, the focus ring, text selection, the language toggle's hover text, and the favicon. It has the same value as Line 1.
- **Deep Route Blue** (#003f80): Hover fill and border of the primary action.

### Secondary
- **Line 1 Blue** (#0052a4): Project 1, with paper-white numerals.
- **Line 2 Green** (#00a84d): Project 2, with ink numerals.
- **Line 3 Orange** (#ef7c1c): Project 3, with ink numerals.
- **Line 4 Sky** (#00a5de): Project 4, with ink numerals.
- **Line 5 Violet** (#996cac): Project 5, with true black numerals (#000000), because ink falls below 4.5:1 on this colour and black reaches 5.1:1.
- **Line 6 Ochre** (#cd7c2f): Project 6, with ink numerals.

### Neutral
- **Ink** (#111827): Headlines, body text, interchange stations and links, rail stations, and the pressed chip fill.
- **Slate Mute** (#4b5563): Supporting copy, metadata, station labels, idle navigation.
- **Hairline Grey** (#e5e7eb): Section and project dividers, secondary button and chip borders, the unfilled rail.
- **Paper** (#ffffff): The page ground, the hollow centre of every ring station, and text on filled controls.

### Night Route (dark theme)
The dark theme swaps the neutrals and keeps every rule. The page's ink becomes the ground, so the night ground is a deep navy from the ink family rather than neutral black.
- **Night Paper** (#0d1424): The ground, ring-station centres, and text on filled controls, exactly where Paper sits in light.
- **Night Ink** (#e5e9f0): Everything Ink carries in light, at 15:1 on the ground.
- **Night Mute** (#9ca6b5): Supporting copy, at 7.5:1.
- **Night Hairline** (#253045): Dividers, borders, and the unfilled rail.
- **Night Route Blue** (#4d90e0): Line 1 and the route colour together, lifted because #0052a4 reaches only 2.4:1 on the night ground. Primary actions fill with it and take Night Paper text (5.6:1); hover lightens to #7aaeec. Line 1 numerals turn Night Paper.
- Lines 2 to 6 keep their light values and numeral colours; each reaches at least 4.4:1 on the night ground.

The theme follows the operating system until the visitor uses the top bar toggle. The choice is stored under the `theme` key and set as `saved-theme` on the root element before first paint, the same contract as the blog's Quartz theme, so one choice holds across the domain.

### Named Rules
**The Night Print Rule.** Dark is a palette swap, never a restyle. No glows, no gradients, no neon line colours; layout, shapes, and every rule here stay as they are in light.

**The Numbered Line Rule.** Project N always wears Seoul metro line N's colour, on its badge, its station strip, its map line, and its legend chip. Colour identifies a project and is never chosen for mood.

**The Interchange Ink Rule.** A technology shared by several projects belongs to no single line, so its station and label turn ink.

### Undecided
Whether line-1 blue stays as the page's route colour is an open decision. The Primary entries above record what ships today, and they do not establish a rule for future surfaces.

## Typography

**Display Font:** Pretendard (with -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif)
**Body Font:** Pretendard, same stack
**Label/Mono Font:** None. Labels use Pretendard, and tabular numerals handle dates and stats.

**Character:** One neutral Korean-Latin sans used plainly. Confidence comes from size and weight steps.

### Hierarchy
- **Display** (700, 2.5rem on phones, 3.75rem from 640px, 4.8rem from 1024px, 1.08, -0.03em): The hero greeting only.
- **Headline** (700, 1.6rem, 1.25, -0.025em): Section titles.
- **Title** (700, 1.3rem, 1.65, -0.025em): Project names.
- **Lead** (400, 1.16rem, 1.65): Hero sub copy in mute, up to 62ch.
- **Body Large** (400, 1.05rem, 1.65): About paragraphs and the contact note, up to 68ch.
- **Body** (400, 1rem, 1.65): Project descriptions, up to 70ch, and skills lists.
- **Action** (600, 0.95rem, 1.65): Button labels.
- **Control** (600, 0.875rem, 1.43): Legend chips and the language toggle.
- **Meta** (400, 0.86rem, 1.65): Project organisation labels and the footer.
- **Label** (600, 0.82rem, 1.65): Station strip names.
- **Badge** (800, 0.82rem, 1.65): Line numbers in project badges.

### Named Rules
**The One Family Rule.** Pretendard sets everything, including the text inside the stack map's SVG. Hierarchy comes from size and weight.

**The Keep-All Rule.** Text breaks with `word-break: keep-all` and `overflow-wrap: anywhere`, so Korean wraps at word boundaries and long tokens still cannot overflow. Every layout must hold in both languages.

### Undecided
Pretendard is currently loaded from jsDelivr (static CSS, v1.3.9). Whether it stays there or becomes self-hosted is an open decision. The fallback stack above is what readers see if the font does not load.

## Layout

The page is one column, capped at 1120px with 24px gutters. Each section is a split of 4 parts title to 8 parts content from 768px, with a 48px column gap and the title sticking while its content scrolls. Below 768px the split collapses to a single stack.

Sections open with a hairline rule and carry 56px of vertical padding on phones and 96px from 768px. Projects sit 32px apart with a hairline between them. Paired actions wrap with a 10px gap.

The stack map is the one element allowed past the column, reaching up to 1392px. Below its 1100px minimum width it scrolls horizontally, with a 40px fade on any edge that has more map beyond it, and phones open it on the interchanges.

From 1024px a fixed 190px route rail occupies the left edge and the content shifts right to clear it. Below 1024px the rail is gone and a sticky top bar with a menu button replaces it. Anchor scrolling leaves 72px of clearance under the top bar and 24px on desktop.

## Elevation & Depth

The system is flat. No element has a shadow, and no surface sits on a tinted panel. Depth appears only as layering: the top bar stays over content at 95% white, the rail's fill runs above its grey track, and in the stack map dimmed lines fall back to 14% opacity while the chosen line stays solid.

### Named Rules
**The Hairline Rule.** Grouping is done with 1px hairlines and whitespace. If a block seems to need a container, give it a rule and more space.

## Shapes

Two shapes do all the work. Circles are stations and line badges, and lines are square-ended 5px to 6px bars in HTML with 9px round-capped tracks in the map, turning only at 45 degrees. Interactive pills and buttons are the only other curves: actions have gently curved corners (8px) and legend chips are fully round.

Ring stations share one construction, a paper-white centre inside a coloured border, and they scale with their role: 13px with a 3px border on station strips, 19px with a 4px border on the timeline, and 24px with a 4px border on the rail.

## Components

### Buttons
Plain and direct, with an arrow only where it tells the reader where the link goes.
- **Shape:** Gently curved corners (8px) with 9px by 18px padding.
- **Primary:** Route blue fill, paper text. Used once per action group.
- **Secondary:** Transparent with a hairline border and ink text.
- **Hover / Focus:** Primary deepens to deep route blue; secondary's border turns ink. Colours ease over the default 150ms. Focus shows a 2px route blue outline offset by 3px.
- **Icons:** Inline 14px stroke SVG arrows, pointing right for in-page moves and up-right for external links. The email action carries none.

### Chips
Legend chips under the stack map select a line.
- **Style:** Fully round, hairline border, control type, with a 22px line badge inside.
- **State:** Hover or keyboard focus highlights the line on the map and turns the border ink. Pressed fills with ink and paper text and holds the highlight. The note line below reserves its height, so choosing a line never moves the page.

### Navigation
- **Route rail (from 1024px):** A fixed 190px rail with five stations spaced 44px apart, labelled at 0.92rem, 600, in mute. A 6px grey track fills with route blue as the page scrolls, reaching each station exactly as its section becomes current. The current station fills with ink and grows to 1.12 scale over 200ms, and its label turns ink at 800.
- **Top bar:** A 40px theme toggle (18px stroke moon, or sun while dark, in mute turning route blue on hover), language toggle, and on small screens a 40px menu button. It is sticky at 95% white below 1024px and static above.
- **Mobile menu:** A hairline-topped stack of mute links that turn ink on hover and close on selection.

### Line Badge
A filled circle in the line's colour with the line number at weight 800: 26px beside project names, 22px inside chips, and a 34-unit circle at the start of each map line. Numerals use the ink colour recorded for that line under Colors.

### Station Strip
Each project's stack as a row of ring stations joined by a 5px bar in the project's line colour, with names in label type beneath. Shared technologies take an ink ring and ink label. The final station has no bar running out of it. On phones each wrapped row stretches to the edge so the line appears to continue.

### Route Timeline
Experience entries on a vertical 5px bar with 19px ring stations and 26px between entries. Each entry stacks a tabular date at 0.84rem in mute, a bold 1.08rem role, and its organisation. It ends at the last station.

### Stack Map
The signature diagram: six project lines fan out on the left, bend at 45 degrees into a tight band, and cross five interchange columns where projects share a technology. Interchanges are larger ink-ringed stations joined by a 3-unit ink link. Map type is set in viewBox units so it scales with the diagram: interchange names at 19 and weight 800, station names at 14 and weight 600, line numbers at 17 and weight 800. Hovering a line, or hovering or focusing its chip, dims the others to 14% opacity over 200ms, and motion is removed under reduced-motion preferences.

### CV (/cv)
Deliberately outside the metro language: a plain black-on-white document meant to be submitted. No line colours, ring stations, or night theme. An 800px sheet with the name, role, and a contact line, then uppercase section heads over a black rule (experience, projects, skills, awards, education), with dates and project addresses right-aligned so they survive printing. A screen-only bar holds the back link, language toggle, and print action; print is A4 with 14mm margins.

## Do's and Don'ts

### Do:
- **Do** give every ring station a real referent: a technology, a section, or a career step.
- **Do** pair each line colour with its recorded numeral colour, using true black only on Line 5.
- **Do** separate sections and projects with 1px hairline rules and whitespace.
- **Do** keep the 2px route blue outline with its 3px offset on every keyboard focus state.
- **Do** reserve the height of any text that appears on interaction, as the map's note line does.
- **Do** check every layout in both Korean and English, and in both light and night themes.
- **Do** reference colour tokens rather than literal hex, so the night palette reaches every element, SVG strokes included.

### Don't:
- **Don't** build a dark terminal portfolio or a bento card grid; the direction refuses both.
- **Don't** wrap projects or sections in filled or bordered cards. Borders belong to buttons and chips.
- **Don't** add box shadows. Depth in this system is layering and opacity only.
- **Don't** use metro colours as decoration or reassign them; a line colour always identifies its numbered project.
- **Don't** put white numerals on Lines 2 to 6, where they fall below 4.5:1.
- **Don't** set running text in a metro line colour.
- **Don't** add a second type family.
