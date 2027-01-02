---
name: lehdev.de
description: Lars's own photographs, four equal chapters on one horizon rule.
colors:
  night-field: "#0d120b"
  field-panel: "#171e13"
  evening-paper: "#fff8ea"
  evening-soft: "#c3c4ae"
  photo-soft: "#e4e2cd"
  sun-amber: "#ffc34d"
  noon-ground: "#f4f6f0"
  noon-panel: "#e8ece0"
  noon-ink: "#141b10"
  noon-soft: "#48533f"
  noon-amber: "#855600"
  evening-danger: "#ff8f7e"
  evening-ok: "#a3d977"
  noon-danger: "#a3231b"
  noon-ok: "#2f6b24"
typography:
  hero:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(8rem, 13vw, 13rem)"
    fontWeight: 500
    lineHeight: 0.8
    letterSpacing: "-0.035em"
  display:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
  title:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.333
  subtitle:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.333
  body:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
rounded:
  sm: "2px"
  full: "9999px"
spacing:
  gutter: "20px"
  gutter-wide: "56px"
  stack: "24px"
  group: "40px"
  section: "64px"
  page-end: "96px"
components:
  button-primary:
    backgroundColor: "{colors.evening-paper}"
    textColor: "{colors.night-field}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.sun-amber}"
  button-secondary:
    textColor: "{colors.evening-paper}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
  button-secondary-hover:
    backgroundColor: "{colors.field-panel}"
  input:
    backgroundColor: "{colors.field-panel}"
    textColor: "{colors.evening-paper}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  chapter-link:
    textColor: "{colors.evening-paper}"
    typography: "{typography.title}"
    padding: "16px 12px 0 0"
  chapter-link-current:
    textColor: "{colors.sun-amber}"
---

# Design System: lehdev.de

## Overview

**Creative North Star: "The Evening Ride"**

Lars's own photographs carry the site, and everything around them is the field they were taken in: a near-black green at evening, a pale green-white at noon, warm paper ink and one low sun. The home page is one long page: a full-screen photograph with the four interests as equal chapters on a single horizon rule, then the details of the selected chapter below. Selecting a chapter changes the photograph and the details.

Sections and inner pages keep the rule and drop the photograph unless there is real material to show. Structure comes from hairlines, type size and space, not from boxes. The system refuses the portfolio template of an intro followed by a card grid.

**Key Characteristics:**
- Photography first, and only real photographs.
- Four chapters with equal width and equal weight.
- One typeface, Familjen Grotesk, from hero to footnote.
- Hairline rules and spacing in place of containers.
- Flat surfaces, near-square corners.
- Evening and daylight themes; text on a photograph is always evening.

## Colors

A field at two times of day, with the sun as the only accent. Evening is the signature palette and is what photographs always wear; daylight swaps in through the same CSS variables (`ground`, `panel`, `ink`, `soft`, `line`, `accent`, `danger`, `ok`, `warn`) when `.dark` is absent. The visitor chooses light, dark or system.

### Primary
- **Sun Amber / Noon Amber** (`accent`): current chapter, link and button hover, focus ring, caret, checkbox tint, the winner's theme-pick border. `warn` shares the value. The text selection is Sun Amber on Night Field in both themes.

### Neutral
- **Night Field / Noon Ground** (`ground`): page background.
- **Field Panel / Noon Panel** (`panel`): inputs, secondary-button hover, dropdown, sticky bar, progress track, missing-image placeholder.
- **Evening Paper / Noon Ink** (`ink`): headings, primary text, primary-button fill.
- **Evening Soft / Noon Soft** (`soft`): supporting text, dates, specs. On photographs this is Photo Soft.
- **Line** (`line`): `ink` at 18% alpha in both themes, 45% Evening Paper on photographs.

### Status
- **Danger** and **Ok** (`danger`, `ok`): upload and sign-in errors, challenge day status. Always next to words.

The Strava orange (`#fc4c02`) appears on the Strava mark only and is not a system color.

**The Low Sun Rule.** Amber marks where you are or what answers you: the current chapter, its segment on the rule, hover, focus, selection. It is never a decorative fill, a section background or a heading color at rest.

**The Photograph Is Evening Rule.** Anything set on a photograph uses the `.on-photo` scope, which pins the evening palette in both themes, over a Night Field gradient that protects the text.

## Typography

**Display and Body Font:** Familjen Grotesk (with system-ui, sans-serif), loaded with the latin and latin-ext subsets.

**Character:** One warm grotesk, set very large and tight for names and titles, plain and roomy for reading. Headings balance their wrapping; tables and figures use tabular numerals.

### Hierarchy
- **Hero** (500, `clamp(8rem, 13vw, 13rem)`, 0.8): the name on the home photograph; 6.5rem below 768px.
- **Display** (500, 6rem, 0.95): inner-page title; 3rem below 768px.
- **Headline** (600, 1.875rem): section headings and chapter names from 768px up (1.5rem below).
- **Title** (600, 1.5rem): items within a section; bike names grow to 2.25rem from 768px.
- **Subtitle** (400, 1.5rem, `soft`): under the page title and the home introduction; 1.25rem or 1.125rem below 768px.
- **Body** (400, 1rem, 1.625): running text, capped by a 42rem column.
- **Label** (400, 0.875rem): dates, tags, form hints, table heads. The smallest step in use is 0.75rem, for dense metadata.

**The One Family Rule.** Familjen Grotesk carries every role. Hierarchy comes from size and from the step between weights 400, 500 and 600.

## Layout

The page gutter is 20px, 56px from 768px up, shared by header, content, footer and the rules between them. Inner pages are a full-height column: header, content (56px above, 80px wide; 96px below), footer. Content sits left-aligned in a 42rem column; photo-led pages take the full width, and bike photographs bleed through the gutter to the viewport edges (3:2 narrow, 21:9 from 768px).

The home page opens on a full screen (`100svh`). The photograph fills it from 768px up and takes the top 52svh below that. Name and introduction sit at opposite ends above the chapter rule; the four chapters are four columns, two by two on narrow screens. Below it, only the selected chapter's section (80px vertical padding, 112px from 768px) under a sticky chapter bar that also switches chapters. The sticky bar and the inner-page header spread the four chapters across one line when narrow and into four columns from 768px.

Vertical rhythm steps through 24px, 40px, 64px and 96px. Breakpoints are Tailwind's defaults, with `md` (768px) doing nearly all the work.

## Elevation & Depth

Flat. Depth comes from the photograph, its Night Field gradient and the tonal step from `ground` to `panel`.

### Shadow Vocabulary
- **Floating layer** (`0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): the dropdown list and the sticky vote bar.
- **Photo text halo** (`text-shadow: 0 1px 8px rgb(0 0 0 / 0.8)`): the home header, where small text crosses a bright sky.

**The Flat Field Rule.** Surfaces at rest cast no shadow. Only a layer that floats over other content (a dropdown list, a sticky action bar) takes one.

## Shapes

Near-square: controls, boxed blocks and contained images take a 2px corner. Full-bleed photographs are square. Full rounds are reserved for avatars, timeline dots and the progress track. Lines are 1px in `line`; the current-chapter segment is 4px in `accent` and sits on the rule.

## Components

### Buttons
Solid ink that warms to amber.
- **Primary:** `ink` fill, `ground` text, 600, 2px corner, 8px 16px; hover fills `accent`; disabled at 40% opacity.
- **Secondary:** 1px `line` border, `ink` text, 6px 12px; hover takes an `ink` border and `panel` fill.
- **Toggle (vote points):** `line` border and `soft` text; pressed inverts to `ink` fill; points held by another photo fade to 35%.
- **Focus:** every control takes a 2px `accent` outline offset 3px.

### Inputs
Quiet wells: `panel` fill, 1px `line` border, 2px corner, 8px 12px, `soft` placeholder. Checkboxes are native, tinted by `accent`. Errors are `danger` text with `role="alert"`.

### Navigation
Plain words; underline on hover, offset 4px. The site header is `lehdev.de` and the theme toggle, then the four chapters under a hairline; the chapter a page belongs to is amber with the 4px segment above it. Chapter links open that chapter on the home page. The footer is a hairline, the handles in `soft` and the legal links.

### Chapter Rule (signature)
A 1px rule with four equal chapters hanging from it, each a name (600) and a one-line description in `soft`. The chapter in view holds a 4px amber segment and an amber name. On the opening screen each chapter is a button that selects its photograph; the selected one also shows a "See details" link to its section.

### Rows and boxes
Lists (projects, tech stack, bikes, stats, challenge days) are separated by space or hairlines. A bordered box (1px, 2px corner, 20px padding) is used only for the winner's theme pick, with an `accent` border; the upload area is a dashed drop target.

### Photo Challenge
Signed-in pages share a compact title and a second hairline navigation (This month, Past months), current page in amber; Admin is a small link beside Sign out. Past months holds the grid of winning photos with the leaderboard below it. A month is shown on a **Phase Rule**: Submit, Vote, Results as three equal columns on one rule, with the amber 4px segment on the running step. Photographs lead: the ballot shows every entry uncropped in the same box with a sticky bar of the three places, results set the winner large above a grid, and the archive is a grid of winning photos.

### Motion
The photograph settles (opacity 0.35 and scale 1.06 to rest, 1.6s) and the rule draws from the left (1.1s after 0.3s), both on `cubic-bezier(0.16, 1, 0.3, 1)`. Hover changes are short color transitions.

## Do's and Don'ts

### Do:
- **Do** use real photographs, and where there are none say so or leave room.
- **Do** give the four chapters equal columns on one rule.
- **Do** separate content with a 1px `line` rule or with space before reaching for a border box.
- **Do** draw every color from the theme tokens so both evening and daylight work.
- **Do** keep content in a 42rem measure unless the page is photo-led.
- **Do** put motion behind `prefers-reduced-motion: no-preference`.
- **Do** leave room for longer German strings; labels must be able to wrap.

### Don't:
- **Don't** build an intro block followed by a card grid.
- **Don't** invent or stock-fill photographs, or material for a chapter that has none.
- **Don't** use amber as decoration.
- **Don't** add a second typeface.
- **Don't** set a small label or kicker above a heading.
- **Don't** round content beyond 2px; full rounds are for avatars, timeline dots and progress tracks.
