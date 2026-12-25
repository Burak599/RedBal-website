# Design System — RedBal

> Status: **Implemented — STEM Racing-inspired black / yellow / red theme** · Last updated: 2026-12-25
> Token values live in `src/app/globals.css` (`@theme`). When a token changes there, update this document too.

## 1. Creative direction — "STEM Racing-inspired: black, yellow, red"

**Reference:** the official [STEM Racing website](https://www.stemracing.com/) (checked 2026-12-25). Design language taken from it:

- Dark, high-contrast canvas with full-bleed colour sections and white typography.
- Large, heavy **italic** motorsport display headings (official uses *Magistral*; we use the free **Titillium Web 900 italic**), paired with compact uppercase labels.
- Clean technical body copy (official uses *Macho Modular*; we use **Barlow** with slight tracking).
- Compact **~6px button radius** (official: 5.6px) with bold italic uppercase button labels — not pill stickers.
- Racing slash bars, diagonal speed stripes, checkered strips, oversized season plates/numbers.

**RedBal adaptation (team request):** colours locked to **black, yellow and red**; no photography yet, so the hero uses a custom flat SVG race car, typography and geometric colour blocks. **"Bal" = BAL (Bornova Anadolu Lisesi)** — no honey/bee/honeycomb references.

**Principles**

1. **Black canvas, loud accents.** Near-black base with white type; each view gets one strong colour moment — a yellow band or a red band.
2. **Italic display, clean body.** Every heading is heavy, italic and uppercase; body copy stays plain, readable Barlow.
3. **Racing geometry, not stickers.** Skewed slashes (`-skew-x-[18deg]`), checker strips, 56px grid lines, compact radiuses.
4. **Swappable brand layer.** Components use semantic tokens only, so palette updates for the official logo happen in `globals.css`.
5. **Alive but light.** CSS-only reveal, ticker, hover lift; reduced-motion safe.

**Avoid:** cream/paper backgrounds, pastel/cyan/lime/grape colours, pill buttons, hard "sticker" shadows, honeycomb/bee/honey motifs, generic SaaS gradients.

## 2. Color

### 2.1 Tokens (`@theme` in `src/app/globals.css`)

| Token | Hex | Role |
| --- | --- | --- |
| `--color-ink` | `#070708` | Page canvas, dark text on yellow surfaces |
| `--color-panel` | `#111114` | Cards, panels, navbar-adjacent surfaces |
| `--color-panel-2` | `#18181d` | Alternate panels, table headers, FAQ rows |
| `--color-line` | `#2b2b33` | Hairlines, card/panel borders |
| `--color-muted` | `#a8a8b5` | Secondary text on dark surfaces |
| `--color-white` | `#ffffff` | Primary text on dark / red surfaces |
| `--color-yellow` | `#ffd400` | Primary accent — CTAs, key numbers, eyebrows, links, ticker band |
| `--color-yellow-soft` | `#ffe14d` | Optional lighter yellow highlight |
| `--color-red` | `#e10600` | Secondary accent — red bands, red cards, slashes |
| `--color-red-deep` | `#8f0300` | Pressed/hover red, car-body shading, gradient depth |
| `--color-red-bright` | `#ff5c5c` | Red accent **text on dark** surfaces |

**When the official logo arrives:** update only token values in `globals.css` (brand/accents/panel if needed), re-run contrast checks, then update the table above. Components use `bg-yellow`, `text-red-bright`, `bg-panel`, etc. and stay unchanged.

### 2.2 Usage rules

- **Canvas:** `ink`; cards/panels: `bg-panel` + `border border-line`; hover accent `border-yellow`.
- **Text on dark:** `white` primary, `muted` secondary, `yellow` for highlights/eyebrows/links, `red-bright` for small red text. **Never** plain `red` for small text on dark (≈4.0:1) — use `red-bright`.
- **Yellow surfaces** (add `.surface-light` to the section/card): `ink` text, secondary `ink/80`, links ink underlined → hover `red-deep`; focus ring switches to `ink`. Buttons use `dark` or `outlineDark`.
- **Red surfaces:** `white` text only. Yellow only for large display numbers/graphics (3.47:1). Never use `muted` grey on red.
- **Never** use yellow text on red or red text on yellow for small/body text (3.47:1 — large display text ≥ 24px, or ≥ 18.66px bold, only).
- **Buttons:** primary = yellow + ink text; red = red + white text; outline = transparent + white border on dark; dark/outlineDark = for yellow surfaces.
- **Color is never the only signal.**

### 2.3 Checked contrast pairs (WCAG 2.1)

| Foreground on background | Ratio | Result |
| --- | --- | --- |
| `white` on `ink` / `panel` | 20.14 / 18.85 | AAA |
| `muted` on `ink` / `panel` | 8.57 / 8.02 | AAA |
| `yellow` on `ink` / `panel` | 14.07 / 13.17 | AAA |
| `ink` on `yellow` | 14.07 | AAA |
| `white` on `red` | 4.97 | AA normal text |
| `white` on `red-deep` | 9.63 | AAA |
| `red-bright` on `ink` / `panel` | 6.65 / 6.23 | AA normal text |
| `yellow` on `red` | 3.47 | **Large text/graphics only** |
| `red` on `yellow` | 3.47 | **Large text/graphics only** |
| `red` on `ink` / `panel` | ~3.9 / ~3.7 | Not for normal text |
| `ink` on `red` | 4.05 | Not for normal text |
| `muted` on `red` | below AA | Do not use |

## 3. Typography

Loaded via `next/font/google` in `src/app/layout.tsx`, exposed as `--font-titillium` (display) and `--font-barlow` (body). Subsets: `latin` + `latin-ext` (Turkish characters: İ, ı, ş, ğ, ç, ö, ü).

| Role | Family | Weights | Notes |
| --- | --- | --- | --- |
| Display / headings / labels | **Titillium Web** | 700, 900 (+ italic) | Squared, technical, motorsport feel; headings are italic uppercase |
| Body / UI | **Barlow** | 400, 500, 600, 700 | Clean grotesque; slight tracking, high legibility |

**Type scale (fluid, `clamp()`)**

| Class | Size | Line-height | Use |
| --- | --- | --- | --- |
| `.text-display-xl` | `clamp(2.75rem, 8vw, 6.25rem)` | 0.88 | Home hero title |
| `.text-display-lg` | `clamp(2.35rem, 5.2vw, 4.5rem)` | 0.9 | Page headers |
| `.text-h2` | `clamp(1.95rem, 3.8vw, 3.5rem)` | 0.94 | Section titles |
| `.text-h3` | `clamp(1.25rem, 1.6vw, 1.55rem)` | 1.04 | Card / panel titles |
| `.text-lead` | `clamp(1.0625rem, 1.1vw, 1.25rem)` | 1.6 | Intro paragraphs |
| Body | `1rem` | 1.6 | Default |
| `.text-eyebrow` | `0.8rem`, 700 italic uppercase, tracking `0.1em` | 1.2 | Kickers / meta labels |

All display classes are italic, uppercase and `text-wrap: balance`. Body copy max ~68ch.

## 4. Layout, shape & surfaces

- **Container:** max-width 1200px; padding `20px` mobile / `32px` from `sm`.
- **Breakpoints:** Tailwind defaults (`sm 640`, `md 768`, `lg 1024`, `xl 1280`).
- **Section rhythm:** `py-16 sm:py-20 lg:py-24`; compact `py-10 sm:py-12`.
- **Radii:** buttons, badges, chips, inputs `rounded-md` (6px); cards, panels, media frames `rounded-xl` (12px).
- **Borders:** dark panels `border border-line`; accent panels `border-2` in their colour; dashed `border-white/20` for the partner wall.
- **Shadows:** flat by default. One optional hard offset accent (`shadow-[6px_6px_0_0_var(--color-red)]` on the "What happens next" panel). No soft drop shadows.
- **Section colour rhythm:** black (`ink`) default → `panel` sections for contrast → **yellow band** (`.speed-texture` + `.surface-light`) → **red band** (`.speed-texture`) → black. Hero/header/CTA panels use `.racing-grid`.
- **Hero/header decoration:** a yellow media panel with a red offset block behind it (car illustration); headers use large red + yellow skewed slashes on the right with a tilted yellow season plate.

## 5. Signature motifs

Use 2–3 per view, sparingly:

- **Racing grid** — `racing-grid` (56px subtle white grid lines) on dark heroes, headers and CTA panels.
- **Speed slashes** — skewed bars/blocks (`-skew-x-[18deg]`) in red, yellow and white; used as decorative accents behind content and in CTA panels.
- **Checker strip** — yellow/ink checker band between sections, under headers and at the top of the footer.
- **Season plate** — yellow rounded-md border-ink italic plate (`Season 2027`, `Est. 2026`, `Red + Bal`, …) in page headers and hero.
- **Ticker** — yellow band with black italic process words and red diamond separators; pauses on hover; static wrapped row under reduced motion.
- **Race car vector** — flat SVG illustration (red/black/white car on a yellow panel with a red offset block) — generic, not a claim about RedBal's car and no F1 marks.
- **Diagonal speed texture** — `speed-texture` dark stripes on yellow and red bands.

All decorative motifs are `aria-hidden="true"`, `pointer-events-none`, never reduce text contrast, never cause horizontal scroll. **No honeycomb, bee, honey or "bal" motifs.**

## 6. Components

| Component | Notes |
| --- | --- |
| `Button` | Variants `primary` (yellow), `red`, `outline` (white on dark), `outlineDark` & `dark` (for yellow surfaces); `md` / `lg`; `rounded-md`; Titillium 900 italic uppercase; renders `<Link>`, `<a>` or `<button>` |
| `Badge` | `rounded-md` bordered label in Titillium italic bold; tones `yellow`, `red`, `outline`, `outlineDark`, `ink` |
| `SectionHeading` | Eyebrow + slanted red bar + italic h2 + lead; tones `dark` (default on ink), `light` (on yellow), `red` (on red) |
| `Container` | 1200px wrapper with responsive padding |
| `Card` | `rounded-xl border border-line bg-panel` |
| `StatCard` | Big italic display value + eyebrow label; tones `yellow`, `red`, `dark` |
| `ArrowLink` | Italic uppercase display link with arrow; tones `yellow` (on dark) / `ink` (on yellow) |
| `PageHeader` | Dark hero band: racing grid, red/yellow right slashes, eyebrow, display-lg h1, lead, optional actions, tilted yellow season plate, yellow/ink checker strip |
| `Logo` | Official logo when `siteConfig.logo` is set; otherwise italic wordmark fallback "Red" (red-bright) + "Bal" (white) + yellow slash |
| `Navbar` | Sticky `ink/95` bar with bottom hairline; italic uppercase links, active = yellow fill/ink text; yellow **Sponsor RedBal** CTA; accessible mobile menu (`aria-expanded`, `Esc`, focus return, active `aria-current`) |
| `Footer` | Checker strip on top; ink background, columns (Explore / Connect), yellow eyebrows, muted meta, season + class chips |
| `Ticker` | Yellow band, black italic words, red diamond separators |
| `CopyEmailButton` | Client leaf: ink button on yellow card; copies email; "Copied!" with `aria-live` |
| `TeamMemberCard` | Full card on panel (yellow/red/white/panel avatar block with giant italic number); compact variant for Home (yellow, red, white or panel tiles) |
| `TimelineItem` | Coloured year chip (yellow/red/white) + dark panel card; white connector line |
| `ProcessCard` | Dark panel card; accent number + kicker chip in yellow/red/white; hover border-yellow |

Icons are inline SVG; icon-only controls have labels.

## 7. Motion — "alive, but light"

- **Feel:** snappy motorsport energy. Micro-interactions `150ms`; scroll reveal `~500ms`; ease `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Implemented:** CSS scroll-driven reveal (`animation-timeline: view()`, progressive enhancement with visible fallback), hover lift on buttons/cards, logo slash nudge, ticker strip, hover-pause ticker.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables reveal animation, smooth scrolling and ticker animation (ticker collapses to one static wrapped row).
- **Not used:** scroll-jacking, JS animation libraries, parallax layers, autoplay video.

## 8. Imagery

- Real team photos, car renders and CAD/CFD shots go in `public/assets/` when supplied; use `next/image` with dimensions and meaningful alt.
- Until then: the flat SVG race car on yellow, typography, racing grid, slashes and checker strips. **No random stock photos.**
- Alt text describes what matters; decorative graphics are `aria-hidden`.

## 9. Accessibility checklist

- [x] Landmarks: `header`, `nav` (labelled), `main`, `footer`; skip link first in tab order.
- [x] One `<h1>` per page; logical heading levels.
- [x] Keyboard-operable; focus ring: 3px `yellow` on dark surfaces, 3px `ink` inside `.surface-light` (yellow) surfaces.
- [x] AA contrast pairs (§2.3); text on decorative panels sits on solid surfaces.
- [x] Mobile menu: `aria-expanded` / `aria-controls`, closes with `Esc`, returns focus to trigger, closes on navigation.
- [x] `prefers-reduced-motion` honoured.
- [ ] Final manual check at 200% zoom and 320px width before launch.

## 10. Performance guardrails

- Server Components by default; `"use client"` only on `Navbar`, `CopyEmailButton`.
- Fonts via `next/font` with `display: "swap"`; two families (Titillium Web 700/900 normal+italic, Barlow 400–700), `latin` + `latin-ext`.
- No animation or UI libraries; zero extra runtime dependencies beyond Next/React.
- Target Lighthouse mobile ≥ 90; check route JS sizes in `npm run build` output.
