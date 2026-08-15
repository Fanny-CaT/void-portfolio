---
version: alpha
name: Void Graphite
description: A living editorial gallery system for the Void_MC portfolio — graphite slab, acid signal, bouncy always-moving motion, zero hacker vibe.
colors:
  surface: "#141518"
  surface-well: "#101114"
  surface-deep: "#0E0F11"
  surface-void: "#0A0B0C"
  text: "#F2F3F4"
  body: "#9AA0A6"
  muted: "#6B7178"
  accent: "#C1FF00"
  on-accent: "#0A0B0C"
  accent-dim: "#3F4F12"
  rule: "#2A2C31"
  error: "#FF4B3D"
  warning: "#E8B44C"
typography:
  display:
    fontFamily: Unbounded
    fontSize: 6.5rem
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.005em
  statement:
    fontFamily: Syne
    fontSize: 8.5rem
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: -0.01em
  h2:
    fontFamily: Unbounded
    fontSize: 3.4rem
    fontWeight: 700
    lineHeight: 1.05
  h3:
    fontFamily: Bricolage Grotesque
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: Bricolage Grotesque
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.7
  kicker:
    fontFamily: Bricolage Grotesque
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.14em
  meta:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.06em
rounded:
  sharp: 0px
  panel: 6px
  control: 8px
spacing:
  2xs: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  2xl: 104px
  section: 10rem
components:
  site-nav:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.kicker}"
    rounded: "{rounded.sharp}"
    height: 64px
  nav-link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body}"
    typography: "{typography.body}"
    rounded: "{rounded.sharp}"
  marquee:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.statement}"
    rounded: "{rounded.sharp}"
    padding: 14px 0px
  work-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.sharp}"
  image-well:
    backgroundColor: "{colors.surface-deep}"
    rounded: "{rounded.panel}"
  contact-cta:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.display}"
    rounded: "{rounded.sharp}"
  intro-overlay:
    backgroundColor: "{colors.surface-void}"
    textColor: "{colors.text}"
    typography: "{typography.display}"
    rounded: "{rounded.sharp}"
---

# Void Graphite Design System

## Overview

Void Graphite is the design system for Void_MC's portfolio — an independent developer selling craft, so the site itself is the proof. Version 2 is a **living editorial gallery**: minimal, typographic, generous with space — and never fully still. Marquee strips walk across section breaks, the logo takes a periodic bounce-wave, work images drift on a slow float, hovers spring with overshoot. The old terminal/hacker register (SYSTEM_STATUS labels, HUD chrome, blueprint grids, tracked-caps mono everywhere) is explicitly retired: the voice is now human and editorial — sentence case, real sentences, small type that is always legible. The emotional target: alive, playful, precise. Anti-patterns this system exists to prevent: hacker-terminal cosplay, AI-slop gradient/glow mush, and motion so constant or fast it reads as frantic instead of alive.

## Colors

The palette is a monochrome graphite ramp plus one acid signal, unchanged from v1. `surface` (#141518) is the slab — the only page background. `surface-well` and `surface-deep` are depths (floors of carves), not shades; `surface-void` (#0A0B0C) is the deepest floor, used by the intro overlay. `accent` (#C1FF00) stays scarce: marquee stars, work indices, hover ink, the scroll-progress line, one ampersand in the statement. It is never a large fill. `accent-dim` is the solid equivalent of accent at 25% over the slab; implement as `rgba(193, 255, 0, 0.25)`. `rule` draws the 1px editorial section lines. Contrast: `text` ~14.9:1 on surface, `body` ~7.3:1, `muted` ~4.6:1 — `muted` is decorative only (marquee outlines); all reading text uses `body` or `text`. `error`/`warning` exist for image-fallback and form states; success reuses accent.

## Typography

Three display voices and one workhorse, each with one job. **Unbounded** (logo, headers, the contact CTA) is the personality face — chunky, rounded, slightly eccentric; its letterforms already feel bouncy, which is why the living-motion language suits it. Weights: 700 for headers, 900 for the intro wordmark. **Syne** (statement, marquees, about pull-quote) is the editorial gallery voice — wide, extra-bold, arty; used at 800 for set pieces, never for reading. **Bricolage Grotesque** is the filler — all body copy, nav links, kickers; a characterful grotesque that stays warm at text sizes. **JetBrains Mono** appears only in `meta` (work indices, tag lines, the footer) at 12px with modest 0.06em tracking. Hard rules learned from v1: the type floor is **12px** — nothing smaller ever; no ALL_CAPS_SNAKE_CASE labels; tracked uppercase survives only in the `kicker` at 0.14em. Display sizes are fluid: statement `clamp(3rem, 9vw, 8.5rem)`, work titles `clamp(1.9rem, 3.8vw, 3.4rem)`, contact CTA `clamp(2.25rem, 7vw, 6.5rem)` — the YAML values are the design-size reference points.

## Layout

Editorial and airy: a 1500px container with 6vw side padding, 12-column grids inside sections, and 10rem between chapters. There is **no hero section** — the page opens with a full-height typographic statement that flows straight into the work via a walking marquee strip. The full page structure is: statement → marquee → work (one full-width **featured** piece at 21:10, then a two-up **grid** of case studies at 4:3, then a compact **archive** list) → services (three carved cards) → about (4-column portrait beside pull-quote, bio, facts, experience rows) → marquee → contact. Every section opens the same way: kicker + meta line, a large Syne section title, and a 1px `rule` drawn in on scroll. All copy lives in `src/content.ts`; `[bracketed]` values render in the italic `ph` placeholder style until replaced. Under 900px everything stacks single-column and the marquee keeps walking.

## Elevation & Depth

The carve survives from v1 but retreats to a supporting role: the page is one graphite slab, and the only carved elements left are the **image wells** (deep carve: `inset 4px 4px 9px rgba(4,5,6,0.9), inset -1px -1px 2px rgba(255,255,255,0.045)` on a `surface-deep` floor). Everything else — nav, text, marquees, footer — is flat ink drawn on the slab. Drop shadows remain banned; nothing floats above the surface. The elevation story is now: flat editorial page, punctuated by carved windows the work sits inside.

## Shapes

Sharp by default, softened only where carved. Structural elements (rules, marquee borders, nav) are `sharp` (0px). Image wells are `panel` (6px) — the routed edge of a carve. `control` (8px) is reserved for any future carved interactive element. Nothing exceeds 8px; no pills, no circles except decorative marquee stars (✦ glyphs, not shapes).

## Components

`site-nav` is a fixed minimal bar: the Unbounded wordmark left (each letter a span, so the bounce-wave can ripple through it) and four Bricolage `nav-link`s right, whose hover draws a 1px accent underline from the left. `marquee` is the walking strip: duplicated `Syne` 700 outline text (`-webkit-text-stroke` in `muted`, transparent fill) with solid accent ✦ separators, translating at ~26s per loop, borders top and bottom in `rule`. The work section has three tiers: a full-width **featured** piece (21:10 carved `image-well`, info split 7/4 beneath), two-up **work cards** (4:3 wells, index + year row, title, sentence, meta, optional `work-link` with underline-grow), and **archive rows** (title · stack · year on a `rule`, sliding 8px right on hover). Images rest at 90% grayscale and develop to color on hover with a springy scale. **Service cards** are the one remaining carved panel: index, `h3`, two lines, an accent-dashed list; they lift −6px on spring hover. The about block pairs a 4:5 carved portrait well with pull-quote, bio, a `facts` row, and experience rows. `contact-cta` is the footer set piece — a huge Unbounded mailto that shifts right and turns accent on hover, over a `socials` row of underline-grow links. `intro-overlay` is the first-load moment (motion below). Every image well ships a designed state for loading, error, *and empty* — an unfilled slot renders a dashed frame naming exactly where to add the file — a well is never blank. Focus is universal: 1px accent outline at 3px offset.

## Motion & Living Canvas

The system's signature is **living motion**: the page is never fully still, but every ambient movement is slow, small, and calm — alive, not busy. Three ambient loops are sanctioned: the marquee walk (linear, ~26s), the image float (±10px sine, ~3.5s, staggered per row), and the logo bounce-wave (letters hop −35% and bounce back, once every ~3.2s). Ambient loops must satisfy all three constraints — slow, subtle, GPU-cheap (`transform` only) — and all pause under `prefers-reduced-motion`. Interactive motion is **springy**: hovers use `cubic-bezier(0.34, 1.56, 0.64, 1)` overshoot (image scale, title nudge, CTA shift); reveals use the landing ease `cubic-bezier(0.16, 1, 0.3, 1)`. Scroll reveals remain the three v1 primitives — `revealLines` (masked per-word rise), `revealClip` (edge unmask), `drawRule` (scaleX draw) — each firing once. There are no pinned scenes in v2; the page always flows.

The **intro sequence** is the one theatrical moment: a `surface-void` overlay where the wordmark assembles with mixed choreography. Four letters *slide* in from the sides with an elastic jiggle (`elastic.out(1, 0.5)` + skew settle), each dragging a three-bar wind trail whose bars bloom and retract individually so they race. Three letters *drop* from above, land on an already-placed neighbor — both letters squash on impact — then hop sideways into their own slot and settle with a bounce. The overlay then lifts (`power4.inOut`) to reveal the statement. Scroll is locked during the intro; reveals initialize only after it completes. Reduced motion: letters fade in, overlay fades out.

## Do's and Don'ts

**Do:**

- Keep the page gently alive — marquee walking, images floating, the logo waving — always slow, small, and `transform`-only.
- Write like a person: sentence case, real sentences, human meta ("React · GSAP — 2024").
- Keep accent scarce: indices, stars, hover ink, the progress line, one glyph in the statement.
- Give every hover a spring (overshoot bezier) and every reveal a hard mask with a smooth landing.
- Ship a designed loading/error state in every image well, in the quiet `meta` voice.
- Hold the 12px type floor everywhere, and use `body` ink — not `muted` — for anything meant to be read.

**Don't:**

- No hacker/terminal register: no SYSTEM_STATUS labels, no SNAKE_CASE, no HUD chrome, no blueprint grids, no boot logs.
- No drop shadows, gradients, glow, or glassmorphism — the slab stays matte and flat.
- No frantic motion: no ambient loop faster than ~3s, nothing large moving constantly, nothing that ignores `prefers-reduced-motion`.
- No radius above 8px, no pills, no rounded-xl panels.
- No accent as a large fill and no second chromatic accent.
- No type below 12px, and no tracked-caps outside the single `kicker` style.

## Implementation Guide

**1. Tokens.** All values above live as custom properties in `src/index.css` `:root`. The four font roles are `--font-display` (Unbounded), `--font-state` (Syne), `--font-body` (Bricolage Grotesque), `--font-mono` (JetBrains Mono). The two easings are `--ease-spring` and `--ease-land`.

**2. Stack.** GSAP + ScrollTrigger + Lenis + SplitType. Lenis drives ScrollTrigger from one ticker loop (`src/lib/reveal.ts` → `initSmoothScroll`). Reveal primitives (`revealLines`, `revealClip`, `drawRule`) live in the same module; every scroll entrance composes only these three.

**3. Living loops.** Ambient motion is set up once in `App.tsx` after the intro completes: floats via `yoyo: -1` sine tweens on `.float-y`, the logo wave as a repeating timeline over `.logo-letter` spans, the marquee as a pure-CSS keyframe (`translateX(-50%)` on a duplicated track). All three are skipped (or CSS-paused) under reduced motion.

**4. Intro.** `src/components/Intro.tsx`. Letters are measured after `document.fonts.ready` so offsets match rendered Unbounded metrics; sliders and droppers are assigned by index maps (`SLIDERS`, `DROPPERS`). Scroll stays locked until `onDone`.

**5. Discipline.** Animate only `transform` / `opacity` / `clip-path` / `filter`. One `gsap.matchMedia` block splits the reduced-motion path. Kill and rebuild on unmount (context/matchMedia revert). Verify with build + lint; use a real browser for feel — automation tabs throttle rAF and misreport GSAP motion.
