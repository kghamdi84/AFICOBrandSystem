# AFICO Design System

A design system for **AFICO — Arabian Fiberglass Insulation Company Ltd.** (Dammam, est. 1981), the glass-wool insulation manufacturer in the **GIG Group house-of-brands**, sitting beside GIG (petrol/green/lime) and BCOMS (blue/red) as a visually distinct sibling: red · yellow · gray, the desert-rose icon, and the arcs device.

Built from: `uploads/files (3)/afico-brand-design-system.md` (extraction of the AFICO Brand Guidelines v1, May 2008) and `uploads/files (3)/afico-design-tokens.json`. Logo artwork supplied by the user (`uploads/logo_upload-*.png`). The GIG sibling system (project `019e0e63-cd6b-7400-91e3-cd91ac3cdeae`) was mirrored for structure and group conventions.

## ⚠ Legacy corrections (IPO context — read first)

The 2008 source predates GIG ownership. These rules are binding on every output:

- **Never** reproduce the JV attribution line ("J.V. of Zamil Industrial & Owens Corning Corp.") under the logo. The logo runs clean.
- **Never** reuse 2008 entity data. Current approved entity data (from the approved letterhead, 2026-07-15): Arabian Fiberglass Insulation Company (L.L.C), subsidiary of Gulf Insulation Group (Closed Joint Stock), paid-up capital 25M SAR, U.N. 7000679725, T +966 13 331 3333, info@afico.com.sa, National Short Address EIDA6581, afico.com.sa. Use these on stationery; anything else stays placeholder.
- Partner/affiliation logo strips: deprecated pending approvals.
- 25th-anniversary silver jubilee seal: retired.
- Slogan: **"Saving energy for a clean environment"** — CONFIRMED (2026-07-15).

## Index

| Path | Contents |
|---|---|
| `styles.css` | Global entry point (imports the token file) |
| `tokens/colors_and_type.css` | All tokens: colors, type, spacing, radii, elevation, motion |
| `tokens/gig-group-design-tokens.json` | Master group token file with the `afico` node merged |
| `assets/certifications/` | 15 approved third-party certification marks (Saudi Made, SASO, UL, CE, DCL, SGS ISO 9001/14001/45001, SCS EPD/IAQ/Recycled, GreenTag ×2, HPD, EmiratesGBC) — use at supplied colors, never recolor |
| `assets/logo/` | AFICO English logo (transparent PNG) |
| `preview/` | Foundation specimen cards (Design System tab) |
| `components/core|forms|feedback/` | Reusable React primitives |
| `slides/` | Sample deck slides (1280×720) |
| `ui_kits/stationery/` | Letterhead — APPROVED FINAL (2026-07-15): A4, mm-positioned bilingual footer, 4.1mm line grid, GIG endorsement lockup. Do not alter without new approval. |
| `ui_kits/literature/` | ✅ APPROVED FINAL (2026-07-16, v2: 4-page document, gray header with red/yellow accent bars, drawings page) — canonical datasheet template. Technical datasheet (approved red/yellow header system) |
| `assets/reference/` | Approved FDW datasheet renders (design source of truth) |
| `fonts/` | Neo Sans Arabic (6 weights) + Neo Sans Medium |
| `SKILL.md` | Cross-compatible skill file |

## Content fundamentals

Voice is **very clear, concise, easily understood** — a manufacturer explaining plainly.

- **Avoid:** hard sell, jargon, long complicated sentences, excessive footnotes/small print, unnecessary abbreviations, over-punctuation.
- **Casing: prefer lower case.** Capitals only where grammar requires. Eyebrows and labels run lowercase (`.eyebrow` enforces it).
- **Brand values:** Green, Focused, Professional, Innovative, Open. **Personality:** genuine, caring, environmentally-friendly, professional. **Promise:** dedicated to a more energy-saving environment.
- **Bilingual:** Arabic details are always matched to English sizing on every bilingual application. `.ar` flips direction.
- **No emoji. No exclamation marks.** Institutional, factual, environmental.
- Sample register: "AFICO glass wool reduces heat transfer across the building envelope, cutting cooling loads and energy costs."

## Visual foundations

### Palette
Three corporate colors only — **red `#ED1C25`** (PMS 485 C, primary — identical to BCOMS Impact Red), **yellow `#FFD200`** (PMS 116 C, accent), **gray `#C9CBCC`** (PMS 421 C, support). Block backgrounds (roll-ups etc.) may be flooded only in these three. Headings and body run in **editorial gray `#58595B`** — a layout color, not a brand color. Red carries emphasis; yellow punctuates; gray supports.

**Dark blue `#072135`** is the secondary color — confirmed from the supplied swatch (2026-07-15). The 2008 *literature blue* `#00ADEE` band system is **retired**: the approved datasheet design (2025 FDW sheet, `assets/reference/`) uses a red/yellow header system instead (red title block + yellow logo band, certification-badge rail, red section headings).

**Provenance note:** digital values are locked to the color chips supplied by the user on 2026-07-15 (`uploads/pasted-1784119942502-0.png`): red `#ED1C25` (PMS 485 C), yellow `#FFD200` (PMS 116 C), gray `#C9CBCC` (PMS 421 C), editorial text `#58595B`. Pantone-official conversions (`#DA291C / #FFCD00 / #B2B4B2`) remain in the token JSON for print reference only.

### Typography
Brand face is **Neo Sans Arabic** for both English and Arabic — shipped in `fonts/` (Light 300 / Regular 400 / Medium 500 / Bold 700 / Black 800 / Ultra 900, plus Neo Sans Medium Latin). @font-face declarations live in `tokens/colors_and_type.css`; Tahoma/Verdana remain as fallback. Headlines bold (700 ≈ Dax Bold), body regular (400 ≈ Dax Light/Regular). Leading 120% default (100% min, 200% max). No forced justification; no orphans/widows.

### Logo
Desert-rose icon + AFICO wordmark. The **English lockup is the primary logo** (user decision, 2026-07-15); bilingual and Arabic-only variants are not used. Approved artwork only — never adjust, stretch, recolor. Min 150px wide on screen. Clear space = one grid module (≈ icon width) on all sides. Approved backgrounds: white, neutral field, black field. Logo always top of page in applications.

### Graphic element — the arcs
Official artwork now in `assets/brand/` (from Brand Guidelines §2, "Disassembly"): the logo's signature arcs in their disassembled state form the basis for AFICO's communications. Three approved treatments: the flat three-color **disassembled icon** (`arcs-disassembled.png`), and layered **tonal compositions** over gray (`arcs-tonal-gray.png`) and red (`arcs-tonal-red.png`) fields using translucent overlapping arcs. Use the supplied artwork — do not redraw.

### Backgrounds & imagery
Default surface white. Block-color surfaces only in the three corporate colors. The 2008 manual's imagery is product/factory photography (insulation rolls, pipework, plant); warm, literal, captioned. No gradients, no textures, no dark-mode chrome.

### Layout
A **four-column grid** governs all portrait literature and advertising. Generous margins; logo top of page; arcs at corners. Datasheets always open with the blue band + dotted rules.

### Cards, borders, elevation, motion
Group conventions carried over: radii 12/8/4/0, 1px hairlines `--afico-line`, restrained shadows (`--shadow-1/2` cover ~95%), fades and slides on `cubic-bezier(.2,.6,.2,1)`, 120/200/360ms. No glassmorphism, no bounces, no colored-left-border cards.

### Interactive states
- Hover: red fills darken to `--afico-red-dark`; neutral surfaces tint `--afico-gray-20`.
- Press: 96% scale, 80ms.
- Focus: 4px yellow ring `--shadow-glow-yellow`, outside the element.
- Disabled: 38% opacity.

## Iconography

The 2008 manual defines **no icon set**. Rules:
1. **Lucide** (CDN) is the substituted UI icon system — matching the group-wide substitution in GIG. 1.5–2px stroke. Flag if unwanted.
2. The **arcs device** is the brand's graphic identity at hero scale; don't compete with decorative micro-icons.
3. No emoji, no unicode glyphs as icons.
4. The desert-rose icon is part of the logo artwork only — never redrawn or excerpted.

## Intentional additions

- Standard component set (Button…Tooltip) authored from the foundations — the 2008 manual defines print applications, not UI. Flag anything that reads off-brand.
- Digital derivative tints (`--afico-red-dark`, washes) — the manual has no digital palette.

## CAVEATS (please review)

- **Logo variants.** Only the English lockup was provided. The combined bilingual (primary!) and Arabic-only variants, plus any white/black-field versions, are missing — please upload from CC Studio.
- **Hex set locked to sampled artwork values** (#ED1C25/#FFD200/#C9CBCC) per the extraction's own recommendation. Pantone conversions kept in the token JSON.
- **No master group token file was reachable** — `tokens/gig-group-design-tokens.json` was created with the `afico` node merged and stub references to gig/bcoms; merge into the real master when you share it.
- **Entity data** everywhere is placeholder-labeled, per the IPO rules.
