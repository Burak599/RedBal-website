# Design System — RedBal

> Status: **Direction set, tokens to be implemented** · Last updated: 2026-12-25
> Single source of truth for tokens is `src/app/globals.css` (`@theme`). When a token changes there, update this document too. Values below are the starting palette and have been contrast-checked (see §2.3).

## 1. Creative direction — "Honeycomb at high speed"

**RedBal** pairs a bold race-red identity with bright, playful colors. The working concept is **"Honeycomb at high speed"**: the punch of race red combined with warm honey amber and honeycomb geometry. The team is colorful and lively, so the site should feel like a **race-day festival** — energetic, bright, friendly and full of motion — while still reading as a serious, detail-oriented engineering team.

> **Name-story caveat:** `Bal` may reference the school initials **BAL** (Bornova Anadolu Lisesi) rather than "honey" (Turkish _bal_) — this is **unconfirmed**. The honeycomb/amber theme is a visual direction only. Do **not** ship explicit "honey"/"bee" puns or a name-story line until the team confirms. Once the official logo (file pending) is supplied, its colors and shapes take priority; swap the palette/motifs if needed while keeping the system structure.

**Design principles**

1. **Loud colors, clear hierarchy.** Saturated red, honey amber, cyan, lime and grape live on warm cream/paper surfaces with near-black plum ink. Color is used generously for surfaces, shapes and accents, but text always stays high-contrast.
2. **Built, not templated.** Chunky sticker-like cards, hard offset shadows, thick outlines, hexagon/honeycomb cells, speed stripes and playful badge shapes. Nothing should look like an out-of-the-box SaaS template.
3. **Playful + precise.** Big expressive display type and bouncy shapes are balanced by clean grids, readable body text and real engineering data (CAD → CFD → manufacture → test → race).
4. **Mobile-first energy.** Most visitors land from social media on a phone. The first screen must load fast, look vivid and lead clearly to team/sponsor actions.

**Avoid:** sterile pure white/black minimalism, generic dark-neon "tech" gradient look, clutter that hurts readability, stock photos passed off as the team, low-contrast pastel text, over-animation.

## 2. Color

### 2.1 Palette tokens

| Token | Hex | Role |
| --- | --- | --- |
| `--color-red-600` | `#E5232E` | Primary brand red — buttons, hero blobs, highlights, stickers |
| `--color-red-700` | `#B3181F` | Pressed state; **small red text on light surfaces** |
| `--color-red-400` | `#FF6B72` | Red accent text/graphics on dark `ink` surfaces |
| `--color-red-100` | `#FFE4E1` | Soft red tint surfaces |
| `--color-honey-400` | `#FFC531` | Honey amber — secondary brand color, badges, highlights |
| `--color-honey-500` | `#F5A300` | Deeper honey for borders/graphics (not for white text) |
| `--color-sky-400` | `#2BC4F3` | Electric cyan accent (surfaces with ink text, graphics) |
| `--color-sky-700` | `#0B6E99` | Cyan text/links on cream |
| `--color-lime-400` | `#A8E63A` | Lime accent (surfaces with ink text, graphics) |
| `--color-lime-700` | `#3E6B0C` | Lime text on cream |
| `--color-grape-500` | `#7A4DFF` | Grape accent (with white text or graphics) |
| `--color-grape-700` | `#4F2DB8` | Grape text on cream |
| `--color-ink` | `#17121A` | Primary text, outlines, hard shadows, dark section background |
| `--color-muted` | `#5B5260` | Secondary text on light surfaces |
| `--color-cream` | `#FFF8EC` | Default page background |
| `--color-paper` | `#FFFDF8` | Cards/surfaces on cream |
| `--color-line` | `#E8DFD2` | Hairlines and dividers on light surfaces |

### 2.2 Usage rules

- **Page canvas:** `cream`; cards: `paper` with `ink` outline and hard offset shadow (`shadow-sticker`).
- **Text on light:** `ink` for primary, `muted` for secondary; accent text uses `red-700`, `sky-700`, `lime-700` or `grape-700` — **not** the 400/500/600 accents for small text.
- **On `ink` (dark) sections:** `paper`/`cream` text, accents via `honey-400`, `sky-400`, `lime-400`, `red-400`.
- **Buttons:** primary = `red-600` background + white text; secondary = `paper` background + `ink` outline + `ink` text; accent = `honey-400` background + `ink` text. Never `ink` text on `red-600` at body size, never white text on `honey-500` or `sky-400`.
- **Color is never the only signal** (links are underlined, states have icons/text, etc.).

### 2.3 Checked contrast pairs (WCAG 2.1)

| Foreground on background | Ratio | Result |
| --- | --- | --- |
| `ink` on `cream` / `paper` | 17.48 / 18.15 | AAA |
| `muted` on `cream` | 7.05 | AAA |
| `red-700` on `cream` | 6.48 | AA normal text |
| `white` on `red-600` | 4.55 | AA normal text (use ≥ 16px) |
| `white` on `red-700` | 6.85 | AA |
| `ink` on `honey-400` | 11.67 | AAA |
| `ink` on `honey-500` | 8.90 | AAA |
| `ink` on `sky-400` | 9.05 | AAA |
| `ink` on `lime-400` | 12.34 | AAA |
| `white` on `grape-500` | 4.85 | AA normal text |
| `red-400` on `ink` | 6.68 | AA normal text |
| `honey-400` / `sky-400` / `lime-400` on `ink` | 11.67 / 9.05 / 12.34 | AAA |
| `sky-700` / `lime-700` / `grape-700` on `cream` | 5.37 / 6.00 / 8.29 | AA |

**Do not use for normal text:** `red-600` on `cream` (4.31), `red-600` on `paper` (4.48), `ink` on `red-600` (4.05), `white` on `sky-400` (2.04), `white` on `honey-500` (2.07), `grape-500` on `ink` (3.81), `red-400` on `cream` (2.62) — large display text/graphics only. Re-check any new pair before shipping.

The team has an official logo (file pending). When it arrives, match the tokens and motifs to its colors and shapes — keep the system structure, swap the values. If no logo colors are defined, the palette in §2 stands.

## 3. Typography

Loaded with `next/font/google` and exposed as CSS variables (`--font-display`, `--font-sans`).

| Role | Family | Weights | Notes |
| --- | --- | --- | --- |
| Display / headings | **Bricolage Grotesque** | 700–800 | Playful, slightly quirky engineering feel; tight tracking on big sizes |
| Body / UI | **DM Sans** | 400–700 | Friendly, highly legible; 400 for body, 600–700 for buttons/labels |
| Optional mono labels | **Space Mono** | 700 | Eyebrows, tags, stat captions; skip if it adds weight without value |

**Type scale (fluid, `clamp()`)**

| Token | Size | Line-height | Use |
| --- | --- | --- | --- |
| `display-xl` | `clamp(2.75rem, 7vw, 5.5rem)` | 0.95 | Home hero title |
| `display-lg` | `clamp(2.25rem, 4.5vw, 4rem)` | 1.0 | Page headers, big CTA |
| `h2` | `clamp(1.875rem, 3vw, 3rem)` | 1.05 | Section titles |
| `h3` | `clamp(1.25rem, 1.5vw, 1.625rem)` | 1.15 | Card titles |
| `body-lg` | `clamp(1.0625rem, 1.1vw, 1.25rem)` | 1.6 | Lead paragraphs |
| `body` | `1rem` | 1.65 | Default text |
| `small` | `0.875rem` | 1.5 | Captions, meta |
| `eyebrow` | `0.75rem`, uppercase, tracking `0.12em`, weight 700 | 1.2 | Section kickers |

Long-form text blocks max ~68ch wide. Headings use `text-wrap: balance`; body copy can use `text-wrap: pretty`.

## 4. Layout, shape & surfaces

- **Container:** max-width `1200px`, horizontal padding `20px` mobile / `32px` ≥ `768px`; center-aligned.
- **Breakpoints:** Tailwind defaults — `sm 640`, `md 768`, `lg 1024`, `xl 1280`.
- **Section rhythm:** vertical padding `clamp(4rem, 8vw, 7.5rem)`; tight variant `clamp(3rem, 5vw, 4.5rem)`.
- **Radii:** cards `1.5rem` (24px); large panels `2rem`; buttons pill or `0.875rem`; image frames `1.75rem`.
- **Outlines:** `2px–3px solid ink` on stickers/cards/buttons.
- **Shadows:** hard offset "sticker" shadow `6px 6px 0 var(--color-ink)` (hover can shift to `3px 3px 0` + translate); soft blurred shadows only for floating overlays/menus.
- **Color blocking:** alternate cream sections with full-bleed color panels — e.g. honey (`honey-400` + ink text), grape (`grape-500` + white text), sky (`sky-400` + ink text) or ink (`ink` + cream text). Each page should have at least one bold color moment.
- **Borders between sections:** use color changes, thick ink rules, scalloped/angled edges or checker strips — sparingly.

## 5. Signature motifs (use 2–3 per view, not all at once)

- **Honeycomb / hexagon cells** — SVG pattern backgrounds, clipped photo frames, bullet icons, section corner decorations.
- **Speed stripes & diagonal ribbons** — angled colored bars slicing behind the hero or between sections.
- **Sticker badges** — rotated pills/tags with ink outline and hard shadow ("EST. 2026" only if true; otherwise generic labels like "STEM Racing Team").
- **Checker strip** — small black/ink + paper checker bands as a racing nod (decorative, `aria-hidden`).
- **Number chips** — bold outlined numerals (`01`, `02`, …) for process steps and timeline entries.
- **Marquee ticker** — optional scrolling strip of team values/words; pauses on hover/focus and is static under reduced motion.

All decorative motifs are `aria-hidden="true"`, `pointer-events-none`, and must never reduce text contrast or cause horizontal scroll.

## 6. Component inventory (target)

| Component | Notes |
| --- | --- |
| `Button` | Variants: `primary` (red), `secondary` (paper + ink outline), `accent` (honey), `ghost`; sizes `md`/`lg`; supports `<button>` and `<a>`; pill radius; hard shadow press effect |
| `Badge` / `Tag` | Pill or hexagon-ish sticker, ink outline, color variants |
| `SectionHeading` | Eyebrow + title + optional lead; supports left/center alignment and light/dark surfaces |
| `Card` | Paper surface, ink outline, sticker shadow, rounded-3xl; optional tilt on hover |
| `StatCard` | Big display number + label + accent surface |
| `Navbar` | Sticky, cream/translucent with ink bottom rule, logo/wordmark left, links right, primary CTA; accessible mobile menu (`<button aria-expanded>`) |
| `Footer` | Ink background, cream text, nav links, social links, contact, copyright |
| `TeamCard` | Photo/avatar placeholder, name, role, fun fact/quote; placeholder-safe |
| `Timeline` | Number chips + date + title + description, vertical on mobile / alternating on desktop |
| `SponsorWall` | Logo slots with alt text; on-brand text placeholders until real logos exist |
| `Marquee` | Accessible CSS marquee (see motion rules) |
| `PillLink` | Inline arrow link with underline offset |

Social/contact icons: inline SVG (no icon font); label every icon-only link with `aria-label`.

## 7. Motion

- **Feel:** snappy and springy, never floaty. Micro-interactions `150–250ms`; section reveals `450–700ms`; ease `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Allowed:** hover lift/translate with shadow press, sticker tilt (≤ 3°), staggered fade/slide-up on scroll (CSS `@starting-style`/IntersectionObserver), count-up stats, marquee ticker, subtle floating hexagons in hero.
- **Not allowed:** scroll-jacking, long blocking intro animations, autoplay video with sound, large parallax layers.
- **Reduced motion:** wrap all non-essential animation in `@media (prefers-reduced-motion: no-preference)` or disable via `motion-reduce:` utilities; marquee becomes a static wrapped row; no information is conveyed by motion alone.
- Prefer CSS animations; only add a JS animation library (`motion`) if a concrete interaction cannot be built cleanly with CSS.

## 8. Imagery

- Real team photos, car renders, CAD/CFD screenshots and workshop shots are the goal; collect them from the team (see `docs/content.md`).
- Frames: rounded corners + ink outline + sticker shadow or colored color-block behind the image. Use `next/image` with correct `sizes`.
- Until assets exist: **do not** use random stock photos of people or cars. Use bold typographic panels, honeycomb SVG patterns and labeled placeholders ("Photo coming soon" is not shipped copy — use internal `TODO` placeholders only while building).
- Alt text: describe what matters; `alt=""` for purely decorative images.
- Preferred formats: SVG for logo/icons, WebP/AVIF (or high-quality JPG/PNG converted by `next/image`) for photos.

## 9. Accessibility checklist

- [ ] Landmarks: `header`, `nav` (labelled), `main`, `footer`; skip-to-content link first in tab order.
- [ ] One `<h1>` per page; heading levels never skipped.
- [ ] All interactive elements reachable and operable by keyboard; visible `:focus-visible` ring (3px `ink` outline + 2px offset on light, `paper` on dark).
- [ ] Color contrast meets AA per §2.3; text over decorative patterns sits on a solid surface or has a scrim.
- [ ] Images have appropriate `alt`; decorative SVGs `aria-hidden="true"` and not focusable.
- [ ] Mobile menu: `<button aria-expanded aria-controls>`, closes with `Esc`, focus returns to trigger.
- [ ] `prefers-reduced-motion` honoured.
- [ ] Zoom to 200% and 320px-wide viewport do not break layout or hide content.

## 10. Performance guardrails

- Server Components by default; `"use client"` only on interactive leaves.
- Fonts via `next/font` with `display: "swap"`; limit to 2 families/≤ 4 files total.
- Hero LCP should be HTML/CSS/SVG or a `priority` `next/image` — never a client-rendered-only element.
- Keep home-page JS light: no carousel/slider library, no heavy animation runtime unless justified.
- Target Lighthouse mobile ≥ 90 across all categories; verify with `npm run build` output (route JS sizes) and a local Lighthouse run when available.
