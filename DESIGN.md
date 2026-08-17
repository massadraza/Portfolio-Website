---
name: Massad Raza Portfolio
description: A near-black mission-control telemetry system for a systems-engineering portfolio.
colors:
  bg: "#0a0d10"
  panel: "#0f1417"
  panel-raised: "#141a1e"
  line: "#1e262b"
  fg: "#e7edf0"
  muted: "#7c8791"
  accent: "#4dd8e0"
  accent-dim: "#16292b"
  ok: "#3ddc84"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, Inter, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 4.5vw, 2.9rem)"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Inter, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.6
  data:
    fontFamily: "ui-monospace, SF Mono, JetBrains Mono, Menlo, Consolas, monospace"
    fontSize: "2.4rem"
    fontWeight: 700
  label:
    fontFamily: "ui-monospace, SF Mono, JetBrains Mono, Menlo, Consolas, monospace"
    fontSize: "11px"
    letterSpacing: "0.05em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "10px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
components:
  card-panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.md}"
    padding: "20px"
  card-panel-hover:
    backgroundColor: "{colors.panel}"
  chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg}"
    rounded: "{rounded.sm}"
    padding: "4px 9px"
  link-underline:
    textColor: "{colors.fg}"
---

# Design System: Massad Raza Portfolio

## Overview

**Creative North Star: "Mission Control"**

The site reads as a live ops-dashboard for a systems engineer: a near-black telemetry
ground, a single signal-cyan accent, monospace data type, and a hairline dot-grid that
reads as instrument-panel graph paper rather than decoration. The centerpiece is an
animated, live-look DAG graph of the actual 19-node pipeline — nodes pulse, edges dash
forward — because the person's core claim ("I build pipelines") should be demonstrated,
not just stated.

The system rejects two defaults: the warm-cream/serif portfolio look this project
shipped with previously, and the generic "dark hacker terminal" cliché (green-on-black,
scanlines, glitch type). This is calm, professional instrument-panel dark, not
horror-movie dark — legible telemetry a recruiter can scan in seconds, not cosplay.

**Key Characteristics:**
- Near-black charcoal ground with a faint cyan dot-grid, like graph paper on an
  instrument panel
- One accent color only (signal cyan), used sparingly for live/active state, never as
  a wash
- Monospace for every data point, label, timestamp, and eyebrow; humanist sans for
  headlines and body prose
- Flat panels at rest; a small lift (translateY + soft glow shadow) appears only as a
  hover response on interactive cards
- Live, orchestrated motion (the DAG hero, pulsing status dot) stands in for imagery —
  the interface demonstrates the mechanism it describes

## Colors

A near-monochrome charcoal system with one deliberately rare signal color.

### Primary
- **Signal Cyan** (`#4dd8e0`): the system's only accent. Used for the eyebrow marks,
  active/live DAG nodes and edges, timeline node rings, stat values, hover states, and
  the nav brand mark. Never used as a large fill or background wash.

### Neutral
- **Void** (`#0a0d10`): page background.
- **Panel** (`#0f1417`): card, dag-hero, mini-panel, palette, and footer-adjacent
  surface background — one step lighter than the void.
- **Panel Raised** (`#141a1e`): the DAG node fill, one step lighter than Panel, for
  content sitting inside the dag-hero.
- **Line** (`#1e262b`): all hairline borders and dividers.
- **Fog** (`#e7edf0`): primary text.
- **Muted Fog** (`#7c8791`): secondary text — pitch copy, labels, timestamps, captions.

### Semantic
- **Status OK** (`#3ddc84`): reserved for the pipeline "nominal" status dot only. Not
  a general-purpose success color elsewhere in the system.

### Named Rules
**The One Signal Rule.** Cyan marks the thing that is live, active, or actionable — a
pulsing node, a hovered link, a stat value. Everything at rest stays in the neutral
charcoal scale. If more than one hue is doing work on a given screen, the rule has been
broken.

## Typography

**Display/Body Font:** system sans stack (`-apple-system, Inter, Segoe UI...`)
**Data/Label Font:** system monospace stack (`ui-monospace, SF Mono, JetBrains Mono...`)

**Character:** A plain, high-legibility humanist sans carries headlines and prose —
this system spends its personality budget on color, motion, and structure, not on a
display typeface. Monospace is reserved entirely for anything that reads as data:
labels, eyebrows, stats, timestamps, nav links, chips, footer contacts.

### Hierarchy
- **Display** (700, `clamp(1.9rem, 4.5vw, 2.9rem)`, 1.2): hero `<h1>` only.
- **Headline** (700 inherited, 1.6rem): section `<h2>`.
- **Title** (400–600, 1.0–1.15rem): card and timeline `<h3>`.
- **Body** (400, 1.05rem/0.92rem, 1.55–1.65): pitch and prose copy, muted-fog color,
  55–58ch max width.
- **Data** (700 mono, 2.4rem, tabular-nums): the single big stat in the pipeline-story
  sticky card.
- **Label** (600 mono, 10–12px, uppercase, 0.04–0.06em tracking): eyebrows, nav links,
  chips, timestamps.

### Type Scale

The system is hand-tuned per component rather than locked to a strict rem ramp — this
is the actual, documented scale in use; anything outside it is drift.

| Size | Where |
|---|---|
| `8px` | DAG node micro-labels |
| `0.72rem` | nav links, timeline date |
| `0.75rem` | project-card date |
| `0.78rem` | palette hint |
| `0.8rem` | model-story step number |
| `0.82rem` | nav-links row |
| `0.85rem` | about-edu meta text |
| `0.9rem` | footer, palette-item |
| `0.92rem` | project/timeline body copy, hero links, now-detail |
| `1rem` | palette input, nav brand |
| `12px` | section eyebrow |
| `13px` | hero eyebrow |
| `1.1rem` | card/timeline `<h3>` |
| `1.15rem` | model-story step `<h3>` |
| `1.6rem` | section `<h2>` |
| `2.4rem` | pipeline-story stat (Data role) |
| `clamp(1.9rem, 4.5vw, 2.9rem)` | hero `<h1>` |

### Named Rules
**The Eyebrow Comment Rule.** Every section eyebrow and the hero eyebrow are prefixed
with `//` in monospace, styled like a code comment introducing the block below it —
reinforces the engineering-notebook register without resorting to a terminal-prompt
cliché throughout the whole page.

## Layout

Single centered column, `max-width: 920px`, `24px` side padding. Sections stack with
`48px` vertical padding and a `1px` hairline top border — no card chrome around
sections themselves, only around the components inside them. The pipeline-story
section switches to a two-column scrollytelling layout (`1.3fr / 1fr`) above 760px,
collapsing to one column below it. Grids (mini-panel row, telemetry-style rows,
skills, projects) collapse from 3/2-column to 1-column between 640–700px. Nav links
scroll horizontally rather than wrap on narrow viewports, so the link set never breaks
its single line.

## Elevation & Depth

Flat by default: every panel, card, and dag-hero surface sits at the same visual
plane, separated only by a hairline border (`--line`) and a one-step background shift
(`--panel` vs `--panel-raised`). Depth is not implied at rest. A small lift — 2px
upward translate plus a soft cyan-tinted glow — appears only as a hover response on
interactive cards (project cards), signaling "this is clickable" without ever
suggesting resting elevation. The command palette overlay is the one true
elevated surface (large ambient shadow), because it is a modal breaking out of the
page's plane.

### Shadow Vocabulary
- **Hover Lift** (`0 8px 24px color-mix(in srgb, var(--accent) 12%, transparent)`):
  interactive card hover only.
- **Overlay** (`0 20px 60px rgba(0,0,0,0.5)`): the command palette modal only.

### Named Rules
**The Flat-Until-Touched Rule.** Nothing casts a shadow at rest. A shadow appearing
is always a direct response to interaction (hover) or modality (overlay) — never
ambient decoration.

## Shapes

Small, consistent radii throughout: `4px` for chips, kbd hints, and DAG nodes; `6px`
for panels, cards, and the dag-hero container; `10px` for the command palette modal
only. No pill/fully-rounded shapes anywhere — status indicators and timeline nodes are
true circles (function, not decoration), never rounded rectangles. Borders are always
`1px` hairlines in `--line`, except the timeline node ring (`2px` in `--accent`) and
the dag-hero node strokes, which use color rather than weight to signal state.

## Components

### Buttons / Links
- **Shape:** underline only — hero and section links carry a `2px` solid
  `--accent` bottom border, no button chrome, no pill background.
- **Hover:** nav and footer links shift from `--muted` to `--accent` text color; no
  background change.

### Cards
- **Corner Style:** 6px radius.
- **Background:** `--panel` at rest.
- **Border:** 1px `--line`, shifts to `--accent` on hover (project cards).
- **Shadow Strategy:** flat at rest; hover lift per Elevation & Depth.
- **Internal Padding:** 20px (project cards), 16–18px (mini-panels).

### Chips (Skills / Project Tags)
- **Style:** `--panel` background, 1px `--line` border, 4px radius, monospace label,
  10.5–12px.
- **State:** static; no selected/unselected variants exist yet.

### Navigation
- **Style:** sticky, blurred-glass `color-mix` translucent background over the page's
  own charcoal, 1px bottom hairline. Brand mark is a `>` prompt glyph plus "MR" in
  monospace cyan. Links are uppercase monospace labels in `--muted`, cyan on hover.
  Scrolls horizontally on narrow viewports rather than wrapping.

### Command Palette
- **Style:** centered modal, `--panel` background, 10px radius, large ambient shadow,
  monospace input and list, cyan highlight (`--accent-dim`) on the active row.

### DAG Hero (signature component)
An animated SVG graph standing in for the hero image: 13 nodes arranged as a
19-node-implying pipeline, "live" nodes pulse (opacity animation on their core dot)
and their outgoing edges animate a dashed stroke forward, "idle" nodes and edges stay
static gray. A status line below reads `pipeline status — nominal — 19 nodes active`
with a small glowing status-OK dot. This is the system's one signature move — the
interface demonstrating its own subject matter — and should not be diluted into a
generic icon or static diagram in future extensions.

## Do's and Don'ts

### Do:
- **Do** keep cyan (`--accent`) reserved for live/active/hover state — never a resting
  fill or large background area (**The One Signal Rule**).
- **Do** set every label, stat, timestamp, nav link, and chip in the monospace stack;
  keep headlines and body prose in the sans stack.
- **Do** keep panels flat at rest and reserve shadow for hover/overlay states only
  (**The Flat-Until-Touched Rule**).
- **Do** use true circles for status/state indicators (timeline nodes, status dot),
  never a rounded rectangle standing in for a dot.
- **Do** prefix section eyebrows with `//` in monospace (**The Eyebrow Comment Rule**).

### Don't:
- **Don't** add gradients, glass/neon glow fills, or a second accent hue — this is a
  one-signal-color system.
- **Don't** use pill-shaped (fully rounded) buttons or badges; radius stays at 4–6px
  (10px only for the command palette modal).
- **Don't** revert to the warm-cream/amber palette this project shipped with
  previously, or drift toward a green-on-black "hacker terminal" cliché — both are
  named anti-references for this system.
- **Don't** put fabricated or dashboard-y stat tiles in the hero; real numbers belong
  in prose, timeline entries, and the pipeline-story sticky card, not a standalone
  stat-grid widget.
