# Design System — RedBal

> Status: **Implemented (working brand palette — final colors pending official logo)** · Last updated: 2026-12-25
> Token values live in `src/app/globals.css` (`@theme`). When a token changes there, update this document too.

## 1. Creative direction — "Pit-lane energy"

RedBal is a six-student **STEM Racing** team from **Bornova Anadolu Lisesi (BAL)** in İzmir. The brief is **colorful and lively**, so the site feels like a **race-day festival**: bold red, warm cream, saturated accent colors, sticker-like shapes, diagonal speed stripes, checker strips and big expressive type — balanced by clean grids and readable engineering content.

**Name note:** "Bal" = **BAL**, the initials of Bornova Anadolu Lisesi. There are **no honey/bee/honeycomb references** anywhere.

**Design principles**

1. **Loud color, clear hierarchy.** Saturated red as the anchor, honey-free warm neutrals (cream/paper/ink) plus sunny amber, electric cyan, lime and grape accents. Text always high-contrast.
2. **Built, not templated.** Thick ink outlines, hard offset "sticker" shadows, speed stripes, checker bands, number chips and badge stickers — never generic SaaS gradients.
3. **Playful + precise.** Big display type and bouncy shapes balanced by clean readable body copy and real engineering content.
4. **Mobile-first energy.** Most visitors land from Instagram on a phone; the first screen must feel vivid, load fast and lead to team/sponsor actions.
5. **Swappable brand layer.** Components use semantic tokens only, so when the official logo arrives the palette changes in one file.

**Avoid:** sterile black/white minimalism, generic dark-neon gradients, clutter, stock photos presented as the team, low-contrast pastel text, over-animation.

## 2. Color

### 2.1 Tokens (`@theme` in `src/app/globals.css`)

| Token | Hex | Role |
| --- | --- | --- |
| `--color-brand` | `#E5232E` | Primary race red — buttons, hero shapes, stickers |
| `--color-brand-strong` | `#B3181F` | Pressed state; **small red text on light surfaces** |
| `--color-brand-bright` | `#FF6B72` | Red accent text/graphics on dark `ink` surfaces |
| `--color-brand-soft` | `#FFE4E1` | Soft red tint surface |
| `--color-sun` | `#FFC531` | Sunny amber accent — stickers, highlights, surfaces with ink text |
| `--color-sun-deep` | `#F5A300` | Deeper amber for borders/graphics (never white text on it) |
| `--color-sky` | `#2BC4F3` | Electric cyan accent surface/graphics (ink text only) |
| `--color-sky-deep` | `#0B6E99` | Cyan text/links on light surfaces |
| `--color-lime` | `#A8E63A` | Lime accent surface/graphics (ink text only) |
| `--color-lime-deep` | `#3E6B0C` | Lime text on light surfaces |
| `--color-grape` | `#7A4DFF` | Grape accent surface (white/paper text or graphics) |
| `--color-grape-deep` | `#4F2DB8` | Grape text on light surfaces |
| `--color-ink` | `#17121A` | Primary text, outlines, hard shadows, dark sections |
| `--color-muted` | `#5B5260` | Secondary text on light surfaces |
| `--color-cream` | `#FFF8EC` | Default page background |
| `--color-paper` | `#FFFDF8` | Cards and raised surfaces on cream |
| `--color-line` | `#E8DFD2` | Hairlines/dividers on light surfaces |

**When the official logo arrives:** update only the brand token values (and accent values if needed) in `globals.css`, re-run contrast checks, then update the table above. Component classes (`bg-brand`, `text-sun`, …) stay the same.

### 2.2 Usage rules

- **Canvas:** `cream`; cards: `paper` + `border-2 border-ink` + `shadow-sticker`.
- **Text on light:** `ink` primary, `muted` secondary; accent text uses `brand-strong`, `sky-deep`, `lime-deep` or `grape-deep` — not the 400/500-level accents for small text.
- **On `ink`:** `paper`/`cream` text; accents `brand-bright`, `sun`, `sky`, `lime`.
- **Buttons:** primary = `brand` + white text; secondary = `paper` + `ink` outline + `ink` text; accent = `sun` + `ink` text; ghost = transparent + `ink` text. Never `ink` text on `brand` at body size, never white text on `sun-deep` or `sky`.
- **Color is never the only signal.**

### 2.3 Checked contrast pairs (WCAG 2.1)

| Foreground on background | Ratio | Result |
| --- | --- | --- |
| `ink` on `cream` / `paper` | 17.48 / 18.15 | AAA |
| `muted` on `cream` | 7.05 | AAA |
| `brand-strong` on `cream` | 6.48 | AA normal text |
| `white` on `brand` | 4.55 | AA normal text (≥ 16px) |
| `white` on `brand-strong` | 6.85 | AA |
| `ink` on `sun` | 11.67 | AAA |
| `ink` on `sun-deep` | 8.90 | AAA |
| `ink` on `sky` | 9.05 | AAA |
| `ink` on `lime` | 12.34 | AAA |
| `white` on `grape` | 4.85 | AA |
| `brand-bright` on `ink` | 6.68 | AA |
| `sun` / `sky` / `lime` on `ink` | 11.67 / 9.05 / 12.34 | AAA |
| `sky-deep` / `lime-deep` / `grape-deep` on `cream` | 5.37 / 6.00 / 8.29 | AA |
| `paper` on `ink` | 18.15 | AAA |

**Do not use for normal text:** `brand` on `cream` (4.31), `brand` on `paper` (4.48), `ink` on `brand` (4.05), `white` on `sky` (2.04), `white` on `sun-deep` (2.07), `grape` on `ink` (3.81), `brand-bright` on `cream` (2.62) — large display text/graphics only. Re-check any new pair.

## 3. Typography

Loaded via `next/font/google` in `src/app/layout.tsx`, exposed as `--font-bricolage` (display) and `--font-dm-sans` (body). Subsets: `latin` + `latin-ext` (Turkish characters: İ, ı, ş, ğ, ç, ö, ü).

| Role | Family | Weights | Notes |
| --- | --- | --- | --- |
| Display / headings | **Bricolage Grotesque** | 700–800 | Playful, engineered character; tight tracking on large sizes |
| Body / UI | **DM Sans** | 400–700 | Friendly, highly legible |

**Type scale (fluid, `clamp()`)**

| Role | Size | Line-height | Use |
| --- | --- | --- | --- |
| Display XL | `clamp(2.75rem, 7vw, 5.5rem)` | 0.95 | Home hero title |
| Display LG | `clamp(2.25rem, 4.5vw, 4rem)` | 1.0 | Page headers |
| H2 | `clamp(1.875rem, 3vw, 3rem)` | 1.05 | Section titles |
| H3 | `clamp(1.25rem, 1.5vw, 1.5rem)` | 1.15 | Card titles |
| Lead | `clamp(1.0625rem, 1.1vw, 1.25rem)` | 1.6 | Intro paragraphs |
| Body | `1rem` | 1.65 | Default |
| Small | `0.875rem` | 1.5 | Captions/meta |
| Eyebrow | `0.75rem`, uppercase, tracking `0.14em`, weight 700 | 1.2 | Section kickers |

Body text blocks max ~68ch. Headings `text-wrap: balance`.

## 4. Layout, shape & surfaces

- **Container:** max-width 1200px; padding `20px` mobile / `32px` from `sm`.
- **Breakpoints:** Tailwind defaults (`sm 640`, `md 768`, `lg 1024`, `xl 1280`).
- **Section rhythm:** `py-16 sm:py-20 lg:py-28`; compact variant `py-12 sm:py-16`.
- **Radii:** cards `rounded-3xl` (24px); big panels `rounded-[2rem]`; buttons pill; image frames `rounded-3xl`.
- **Outlines:** `border-2 border-ink` on stickers/cards/buttons.
- **Shadows:** `shadow-sticker` = `6px 6px 0 var(--color-ink)`; `shadow-sticker-sm` = `3px 3px 0 var(--color-ink)`. Hover press: translate by 3px + `shadow-sticker-sm`. Soft blur shadows only for overlays/menus.
- **Color blocks:** alternate cream sections with full-bleed color panels — sun, sky, grape or ink backgrounds. Every page has at least one bold color moment.

## 5. Signature motifs

Use 2–3 per view, sparingly:

- **Speed stripes** — angled/rounded bars in brand/sun/sky behind hero and panels.
- **Checker strip** — ink + paper checker bands as thin racing separators (decorative, `aria-hidden`).
- **Sticker badges** — rotated pill/tag labels with ink outline and hard shadow.
- **Number chips** — bold outlined numerals (`01`, `02`, …) for steps and timeline entries.
- **Ticker** — scrolling process words (“DESIGN · ANALYSE · MANUFACTURE · TEST · RACE”); pauses/hides duplicate under reduced motion.
- **Race car vector** — flat SVG illustration of a generic miniature F1-style car (not a team car claim, no F1 marks).

All decorative motifs are `aria-hidden="true"`, `pointer-events-none`, never reduce text contrast, never cause horizontal scroll. **No honeycomb, bee, honey or "bal" motifs.**

## 6. Components

| Component | Notes |
| --- | --- |
| `Button` | Variants `primary` / `secondary` / `accent` / `ghost`; sizes `md` / `lg`; renders `<Link>`, `<a>` or `<button>`; pill; press effect |
| `Badge` | Sticker pill; tones `brand`, `sun`, `sky`, `lime`, `grape`, `ink`, `paper` |
| `SectionHeading` | Eyebrow + title + optional lead; align left/center; light/dark |
| `Container` | Max-width wrapper with responsive padding |
| `Card` | Paper surface + outline + sticker shadow + rounded-3xl |
| `StatCard` | Display number + label on a color block |
| `ArrowLink` | Inline arrow link with underline offset |
| `PageHeader` | Page hero: eyebrow, h1, lead, decorative stripes/checker |
| `Logo` | Shows official logo when `siteConfig.logo` is set, otherwise a styled "Red" + "Bal" wordmark fallback |
| `Navbar` | Sticky cream bar, desktop links + CTA, accessible mobile menu (`aria-expanded`, `Esc`, focus return, active `aria-current`) |
| `Footer` | Ink background, big wordmark, link columns, email + Instagram, school/location |
| `Ticker` | Process-word ticker (CSS animation; static wrapped row under reduced motion) |
| `TeamMemberCard` | Numbered card with photo/avatar slot, name, role (placeholder-safe) |
| `Timeline` | Numbered milestone cards with date chips |
| `CopyEmailButton` | Client leaf: copies email, shows "Copied!" with `aria-live` |

Icons are inline SVG; icon-only links have `aria-label`.

## 7. Motion — "alive, but light"

- **Feel:** snappy and springy. Micro-interactions `150–250ms`; scroll reveal `~500ms`; ease `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Implemented:** CSS scroll-driven reveal (`animation-timeline: view()`, progressive enhancement with visible fallback in unsupported browsers), hover press/lift, ticker strip, rotated stickers.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables reveal animation, ticker animation and smooth scrolling; ticker shows a single static wrapped row.
- **Not used:** scroll-jacking, heavy JS animation libraries, parallax layers, autoplay video.

## 8. Imagery

- Real team photos, car renders and CAD/CFD shots go in `public/assets/` when supplied; use `next/image` with dimensions and meaningful alt.
- Until then: bold typographic panels, the flat SVG race car illustration, checker/speed motifs. **No random stock photos.**
- Alt text describes what matters; decorative graphics are `aria-hidden`.

## 9. Accessibility checklist

- [x] Landmarks: `header`, `nav` (labelled), `main`, `footer`; skip link first in tab order.
- [x] One `<h1>` per page; logical heading levels.
- [x] Keyboard-operable; visible `:focus-visible` ring (3px ink on light, paper on dark surfaces).
- [x] AA contrast pairs (§2.3); text on decorated panels sits on solid surfaces.
- [x] Mobile menu: `aria-expanded` / `aria-controls`, closes with `Esc`, returns focus to trigger, closes on navigation.
- [x] `prefers-reduced-motion` honoured.
- [ ] Final manual check at 200% zoom and 320px width before launch.

## 10. Performance guardrails

- Server Components by default; `"use client"` only on `Navbar`, `CopyEmailButton`.
- Fonts via `next/font` with `display: "swap"`; two variable families, `latin` + `latin-ext`.
- No animation or UI libraries; zero extra runtime dependencies beyond Next/React.
- Target Lighthouse mobile ≥ 90; check route JS sizes in `npm run build` output.
