# Roadmap & Progress — RedBal Website

> Last updated: 2026-12-25

## Phase 0 — Preparation & scaffolding ✅

- [x] Kickoff answers captured (purpose, stack, style, hosting, language, remote)
- [x] STEM Racing researched and summarized (`docs/competition.md`)
- [x] Project brief written (`docs/brief.md`)
- [x] Design system documented (`docs/design-system.md`)
- [x] Content source of truth (`docs/content.md`)
- [x] Repository initialized, `origin` connected to `https://github.com/Burak599/RedBal-website.git`
- [x] Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 scaffolded in `src/`
- [x] Scripts: `dev`, `build`, `start`, `lint`, `typecheck`
- [x] `AGENTS.md`, `opencode.json`, `.opencode/` agents + commands
- [x] CI workflow (`.github/workflows/ci.yml`): lint + typecheck + build
- [x] Asset drop folders (`public/assets/*`) + guide (`public/assets/README.md`) + `.env.example`
- [x] Confirmed facts synced: "Bal" = BAL (Bornova Anadolu Lisesi), founded 2026, rebalracing@gmail.com, Instagram @bal_bbmyt, story draft

## Phase 1 — Content intake (in progress)

**Confirmed**

- [x] Category / class: **Secondary — Professional**; season: **2027**
- [x] Location / school: **İzmir, Türkiye — Bornova Anadolu Lisesi**; team size: **6 students**
- [x] Sitemap confirmed: multi-page — Home, Team, The Car, Journey, Sponsors, Contact
- [x] Contact: email `rebalracing@gmail.com` + Instagram `@bal_bbmyt`
- [x] Visual direction: colorful & lively, motion "alive but light"; final colors pending logo
- [x] Delivery: team drops assets in `public/assets/` and connects Vercel; launch target 1–2 weeks
- [x] Team story + founding year (polished English draft live — awaiting sign-off)
- [x] Sponsorship packages exist (details pending)

**Still needed from the team** (see `docs/content.md` §2 for the full checklist)

- [ ] Logo files (SVG/PNG) + official brand colors/fonts, if defined
- [ ] Names/display names + roles for the six members (optional bios, fun facts, photos)
- [ ] Mentor/teacher name(s) and role(s)
- [ ] Story + name-line sign-off (2025/2026 years, "representatives/presentation" wording)
- [ ] Car name, design goal, verified specs, build photos/renders
- [ ] Season 2027 milestones, competitions, results (confirmed wording only)
- [ ] Sponsorship package details (tiers/benefits, price display) + current sponsors, if any
- [ ] Privacy permissions (member names/photos, minors)

## Phase 2 — Design system implementation ✅

- [x] Palette, fonts, shadows, motion tokens + custom utilities in `src/app/globals.css` (`@theme`)
- [x] Fonts via `next/font/google` (Bricolage Grotesque + DM Sans, latin + latin-ext)
- [x] UI primitives: `Button`, `Badge`, `Card`, `StatCard`, `ArrowLink`, `SectionHeading`, `Container`, `PageHeader`, `Ticker`, `Decorations`, `CopyEmailButton`
- [x] Layout: `Navbar` (accessible mobile menu, active states), `Footer`, `Logo` (official logo slot + styled wordmark fallback), skip link
- [x] Signature motifs: race car SVG illustration, checker bands, speed stripes, sticker badges, number chips, ticker — no honey/bee motifs
- [x] Temporary favicon (`src/app/icon.svg` "RB" monogram) + metadata base + `viewport` theme color
- [x] Working palette contrast-checked (`docs/design-system.md` §2.3)

## Phase 3 — Home page ✅

- [x] Hero with H1, dual CTAs, race car illustration card + starburst sticker
- [x] Process ticker (Design · Analyse · Manufacture · Test · Race)
- [x] "What is STEM Racing?" explainer + at-a-glance panel
- [x] Verified fact strip (6 students · founded 2026 · season 2027 · BAL)
- [x] Meet RedBal preview with six member cards (temporary placeholders)
- [x] "Inside the car" five-step process on ink section
- [x] 2025→2027 journey preview on sun section
- [x] Sponsorship CTA with prefilled sponsor-pack email
- [x] Responsive layouts verified in build (visual QA checklist below)

## Phase 4 — Additional pages ✅

- [x] `/team` — story, name meaning, team sheet, six member cards, mentor-ready section, CTA
- [x] `/car` — season 2027 status, process cards, Professional class rulebook, Instagram CTA
- [x] `/journey` — timeline, STEM Racing explainer, pathway cards, CTA
- [x] `/sponsors` — why sponsor, where support goes, packages CTA + next steps, partner wall, FAQs (native `<details>`)
- [x] `/contact` — email card + copy button, Instagram, school/location, sponsor CTA
- [x] Custom 404 page
- [x] Per-page metadata (title, description, canonical) + shared OG/Twitter defaults

## Phase 5 — SEO, launch prep & QA (in progress)

- [x] `sitemap.ts` (all six routes), `robots.ts`
- [x] Generated Open Graph image (`src/app/opengraph-image.tsx`, 1200×630, token palette)
- [x] README with pages, structure, placeholder audit, logo swap steps, Vercel steps
- [x] `npm run lint`, `npm run typecheck`, `npm run build` passing on clean checkout
- [ ] Real assets integrated (logo, final colors, photos, renders, sponsor logos)
- [ ] Team content integrated + story sign-off; all `TODO(content)` placeholders resolved or hidden
- [ ] Final review passes with `site-reviewer` and `content-editor`
- [ ] Lighthouse mobile audit on the Vercel deployment (target ≥ 90)
- [ ] Team connects Vercel (`Burak599/RedBal-website`, branch `main`, no env vars)
- [ ] Post-deploy smoke test: all routes, mailto links, Instagram link, copy button, mobile menu, OG preview, sitemap/robots
- [ ] Confirm `/icon.svg` replaced with official mark and `siteConfig.logo` set

## Redesign — STEM Racing-inspired black / yellow / red (2026-12-25) ✅

- [x] Researched the official `stemracing.com` design language: dark canvas, heavy italic display headings (Magistral → Titillium Web 900 italic), technical body font (Macho Modular → Barlow), compact ~6px button radius, full-bleed colour bands, slashes/checker motifs
- [x] Palette locked to **black / yellow / red**: `ink`, `panel`, `panel-2`, `line`, `muted`, `yellow`, `red`, `red-deep`, `red-bright`; every required pair contrast-checked (`docs/design-system.md` §2.3)
- [x] Typography switched to Titillium Web (display, italic uppercase) + Barlow (body); typography scale and button/badge/card shapes rebuilt
- [x] Restyled all UI, layout, card and section components (buttons, badges, section headings, page headers, navbar, footer, ticker, cards, hero, race-car SVG)
- [x] Restyled all seven pages + 404: dark default canvas, yellow ticker band, red "Inside the car" band, yellow journey/rulebook/packages bands, racing-grid CTA panels
- [x] New generated OG image, favicon placeholder and `themeColor` in the new palette
- [x] Docs synced: `design-system.md`, `brief.md`, `content.md`, `AGENTS.md`, `roadmap.md`, `README.md`
- [x] `npm run lint`, `npm run typecheck`, `npm run build` passing after the redesign

## Backlog / ideas (not committed)

- Sponsor pack PDF download on `/sponsors`
- Car gallery lightbox once renders/photos exist
- News/updates section (only if the team will maintain it)
- Turkish language toggle (not in v1 — site language is English)

## Decision log

| Date | Decision | Source |
| --- | --- | --- |
| 2026-12-25 | Team: RedBal; competition: STEM Racing; site language: English | Kickoff |
| 2026-12-25 | Stack: Next.js (App Router) + React + TypeScript + Tailwind CSS | Kickoff |
| 2026-12-25 | Hosting: Vercel; remote: `github.com/Burak599/RedBal-website` | Kickoff |
| 2026-12-25 | Next.js 16.5.3 / React 19.3.1 / Tailwind CSS 4.3.3 scaffolded via `create-next-app` | Preparation |
| 2026-12-25 | Team profile: Secondary — Professional · season 2027 · İzmir, Türkiye · Bornova Anadolu Lisesi · 6 students · founded 2026 | Team intake |
| 2026-12-25 | "Bal" = **BAL (Bornova Anadolu Lisesi)** → honey/bee/honeycomb theme retired; working concept = "Pit-lane energy" | Team intake |
| 2026-12-25 | Contact: `rebalracing@gmail.com` + Instagram `@bal_bbmyt`; no contact form in v1 (mailto + copy button) | Team intake |
| 2026-12-25 | Final brand colors wait for the official logo; components use swappable tokens in `globals.css` | Team intake |
| 2026-12-25 | Motion level: "alive but light" (CSS reveal, ticker, hover/press; reduced-motion safe; no animation libs) | Team intake |
| 2026-12-25 | Launch target: 1–2 weeks; team drops assets in `public/assets/` and connects Vercel | Team intake |
| 2026-12-25 | Story English draft polished from team text and published; awaiting sign-off | Implementation |
| 2026-12-25 | `typecheck` = `next typegen && tsc --noEmit` so route types exist on a fresh checkout/CI | CI verification |
| 2026-12-25 | `cacheComponents` enabled by scaffold → avoid runtime clock in server components (static © 2026, fixed sitemap date) | Build fix |
| 2026-12-25 | Full site built in 5 commits (docs → design system/shell → home → team/car → journey/sponsors/contact → SEO/QA) | Implementation |
| 2026-12-25 | **Redesign:** adopted the official STEM Racing design language adapted to black / yellow / red (team request); Titillium Web italic display + Barlow body; cream/sticker theme retired | Team request + stemracing.com research |
| 2026-12-25 | Confirmed `next dev` agent-rules block in `AGENTS.md` is committed with the redesign | Tooling |

## Post-build QA snapshot (2026-12-25)

Verified locally on a clean build:

- `npm run lint` ✅
- `npm run typecheck` ✅ (`next typegen` + `tsc --noEmit`)
- `npm run build` ✅ — static routes: `/`, `/team`, `/car`, `/journey`, `/sponsors`, `/contact`, `/icon.svg`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`, `/_not-found`; fonts fetched and bundled; no extra client-side runtime libraries.
- Accessibility built in (redesign): landmarks, skip link, one `<h1>` per page, `aria-current` active nav, mobile menu with `aria-expanded` / `aria-controls` / `Esc` + focus return, labelled controls, AA contrast pairs on the black/yellow/red palette, `prefers-reduced-motion` rules.
- Redesign QA (2026-12-25): `lint` ✅, `typecheck` ✅, `build` ✅ (all 12 routes static, including `/opengraph-image`); old palette classes/fonts removed from `src/` (`cream`, `sun`, `sky`, `lime`, `grape`, `brand-*`, `shadow-sticker`, Bricolage/DM Sans).
- Pending manual checks on the deployed URL: real-device/zoom check, Lighthouse mobile score, OG card preview in social debuggers.
