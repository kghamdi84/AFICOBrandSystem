# GIG Design System

A design system for **Gulf Insulation Group (GIG / مجموعة العزل الخليجية)** — a Saudi-based industrial group specialising in thermal, acoustic and moisture insulation systems for buildings, infrastructure and industry. The brand promise is *Reflect and Protect*; the strategic line is *Empowering Sustainability*.

This system codifies the brand for use in product UI, web, presentations and marketing collateral.

## Sources

| Resource | What it gave us |
|---|---|
| `GIG Brand Guidelines.fig` (mounted Figma file, 3 pages: Logo, Colors, Typography-Assets) | Pantone/RGB/CMYK swatches, type rules, brand-element ribbon, Arabic + Latin guidance |
| `uploads/GIG_Logo_RGB-0{1..4}.png` | Master logo lockups (full color, color reverse, white, black) |
| `uploads/GIG_Powerpoint_Template.pptx` | Slide chrome, dark teal master, lime/teal data-viz palette, photography style |
| `uploads/29lt-zawi-*.{otf,ttf}` + `alfont_com_29LTZawi-*.ttf` | Brand display family (Latin + Arabic), 6 weights |
| `uploads/HelveticaNeue*.otf` | Latin secondary — substituted for *Neo Sans Arabic* spec'd in the manual (see CAVEATS) |

## Index

| Path | What's inside |
|---|---|
| `colors_and_type.css` | All design tokens — colors, type families, scale, spacing, radii, elevation, motion. Import this anywhere. |
| `fonts/` | 29LT Zawi (6 weights) + Helvetica Neue (5 weights) |
| `assets/logo/` | Master logos: color, color-on-white, white, black |
| `assets/pptx-media/` | Brand element ribbon + photography extracted from the PowerPoint template |
| `preview/` | Design-system cards (rendered in the Design System tab) |
| `slides/` | Ready-to-edit sample slides matching the PPT template |
| `SKILL.md` | Cross-compatible skill description for Claude Code or the same agent |

## Content fundamentals

The brand voice is **measured, technical and quietly confident** — it is an industrial group that protects buildings; it does not shout. Copy is written from the **company's perspective** ("Gulf Insulation Group secures…", "We deliver…"), not in second person to a consumer. Sentences are short, declarative, and lead with the deliverable.

- **Casing.** Title Case for taglines and section headers ("Brand Tagline", "Reflect and Protect"). Sentence case for body and UI labels.
- **Numbers and section IDs.** Manual sections use a hierarchical numeric prefix in the accent green — *3.2 · Brand Element*, *4.1.1 · Arabic Typeface Styling for Print*. Carry this convention into product docs and decks.
- **Bilingual.** Every public-facing surface should be considered Arabic-first OR true bilingual. Arabic uses 29LT Zawi; do not substitute a different family. RTL is honoured (`.ar` utility flips direction).
- **Tone signals.**
  - *Brand promise:* **Reflect and Protect**
  - *Strategic line / tagline:* **Empowering Sustainability**
  - *Brand pillars:* **Secure Insulation · Heat, Noise, Moisture**
  - *Sample headline pattern:* "Gulf Insulation Group Secures Insulation — to deliver upstream solutions through innovative technologies, excellent service quality."
- **No emoji.** None appear in the brand manual or PPTX. Don't introduce them.
- **No exclamation marks** in marketing copy. The voice is institutional.
- **Pronouns.** "We" for the company; products are referred to by name, not "it". Avoid "you" in marketing — prefer the customer's role ("clients", "partners", "operators").

## Visual foundations

### Palette
A tight three-color brand palette with a heavy bias toward **deep teal** as primary surface and **lime** as the singular punctuation accent. Photography supplies the warmth.
- **Teal `#003D44`** — primary backgrounds, headers, body text on light. Carries 80%+ of brand weight.
- **Green `#48822A`** — secondary accent, eyebrow numerals, secondary chart series, the dark end of the ribbon gradient.
- **Lime `#C1FA00`** — the *one* punch color: data highlights, CTAs on dark, hero accents, key numerals. Use sparingly — the manual treats it as a single accent, never as a flood.

### Typography
- **Display + Headlines:** **29LT Zawi Bold** at large sizes; tight tracking; modest descender lines. Used for both Latin and Arabic per manual section 4.1.
- **Body + UI:** Helvetica Neue Light/Roman (substitute — see Caveats) at 14–18px with generous line-height (≈1.55).
- Headings sit on `#003D44`; bodies on `#02373D` (subtly off-black for paper contexts).
- Numerals are **Bold** and oversized in data contexts (see PPT slide 6/8/9 — "64%", "2023", "08/29").

### Brand element — *the ribbon*
The green-to-lime ribbon is GIG's signature mark beyond the logo. It is a curved, sweeping form with a gradient that moves from `#C1FA00` (light edge) to `#48822A` (deep edge) to `#2C5C19` shadow. It enters slides and pages from a corner, anchoring large negative space. **Never** place it centrally — it always cuts in from an edge, suggesting flow and protection.
- Companion motif: **flowing parallel arc lines** (4–6 thin curves) that emerge from the ribbon's tail. These represent radiating insulation / waves.

### Backgrounds
- **Default surface:** white `#FFFFFF` for documents and product UI.
- **Hero / chrome surface:** deep teal `#003D44` with a soft radial highlight in the upper right (`--gig-deep-bg`).
- **Imagery:** workplace photography of insulation on site — hands installing, glowing pipework, building exteriors. Color-graded warm-cool: warm amber highlights against cool teal shadows. No B&W, no grain.

### Layout rules
- Manual pages run on a **fixed top header** with brand name on left, document title centered, page number right (`Gulf Insulation Group · Brand Usage Manual · PAGE 17`). Carry into long-form decks/docs.
- Section numbers (`3.2`, `4.1.1`) live in the **accent green**, on their own line, immediately above the section title in `#003D44`.
- Generous margins; content blocks are left-aligned with a single column or 2-column split.
- Brand element + headline often live on opposite halves of the page.

### Cards & containers
- Radii: **12px** for cards, **8px** for buttons/chips, **4px** for inputs, **0px** for slide chrome and cover blocks.
- Borders: 1px hairline `--gig-line` (`#D7DEDF`); on dark, `rgba(255,255,255,0.18)`.
- Elevation is restrained — `--shadow-1` and `--shadow-2` cover ~95% of cases. `--shadow-3` only for floating menus / modals.
- The brand has **no soft pastel cards**, **no rounded-corner with colored left-border** trope, **no glassy blurs**.

### Motion
- **Fades and slides**, never bounces. Easing leans on `cubic-bezier(.2,.6,.2,1)` (standard) and `cubic-bezier(.2,.8,0,1)` (emphasised) — no overshoot, no spring physics.
- Durations: **120ms** for hovers, **200ms** for default transitions, **360ms** for emphasised reveals.
- Hero/illustration animations may animate the ribbon's curve — sweep-in from the corner over ~700ms.

### Interactive states
- **Hover (light surfaces):** background tint `--gig-teal-08`, text shifts to `--gig-teal`. On the lime CTA, hover *darkens* to `--gig-green`.
- **Hover (dark surfaces):** background tint `--gig-teal-70`.
- **Press:** 96% scale + same hover tint, 80ms. No long depress.
- **Focus:** 4px lime ring `--shadow-glow-lime` outside the element; never inside.
- **Disabled:** 38% opacity, no color shift.

### Borders, transparency, blur
- Borders are 1px and pixel-aligned. No 2px+ borders in product UI.
- Transparency is used sparingly: the ribbon's gradient, photo overlays (`rgba(0,61,68,0.55)` for legibility scrims), and the focus ring.
- **No backdrop-filter / glassmorphism.** It conflicts with the institutional voice.

### Imagery direction
- Photography is **warm, naturalistic, on-site**. Hands at work, pipework, building envelopes. Hard light is fine.
- Color grade: shadows pulled toward teal, highlights warm. Mid-tones neutral. Never desaturated to grey.
- Crop with intent — leave one quadrant for the ribbon or for type.

## Iconography

The brand manual does **not** define a custom icon set. Two pragmatic rules:

1. **Lucide** (https://lucide.dev) is the substituted icon system for product UI — same neutral humanist stroke logic as the brand wordmark, 1.5–2px stroke, rounded line-caps. Loaded from CDN where possible. Flag if the user wants something different.
2. **The brand element (the ribbon + flowing arcs)** functions as the system's iconographic identity at hero scale. We never compete with it via decorative micro-icons.
3. **Emoji:** never.
4. **Unicode glyphs as icons:** never — use Lucide.
5. **Custom SVGs** are reserved for the logo lockups in `assets/logo/`. We do not redraw them.

When a domain icon is missing (e.g. "thermal insulation" specifically) use Lucide's closest meaning (e.g. `flame`, `wave`, `shield`) and label clearly, rather than inventing.

## CAVEATS (please review)

- **Latin typeface mismatch.** The Brand Usage Manual (page 22, section 4.2.1) specifies **Neo Sans Arabic** as the Latin family for print. The user uploaded **Helvetica Neue**, which is the closest widely-licensed humanist neutral and is what we have aliased as `--font-body`. **If you have the Neo Sans Arabic licence, please share the font files and we will swap them in.**
- **Arabic system fallback.** Manual section 4.1.4 calls for **Tahoma** in PPT/email/system contexts. Tahoma is in `--font-system` and we fall back to it; we do not ship the file.
- **Icon set is a substitution.** Lucide is a pragmatic stand-in; the brand has no defined icon system. Confirm or replace.
- **No product UIs were provided** (no app, website or codebase). We have not built a `ui_kits/` directory — that requires a target product. Slides are the primary applied surface in scope, and live in `slides/`.
- **Brand voice samples** are extrapolated from the manual's headline examples; please send any internal copywriting style guide so we can sharpen.
