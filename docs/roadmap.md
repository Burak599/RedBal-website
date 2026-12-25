# Roadmap & Progress — RedBal Website

> Last updated: 2026-12-25

## Phase 0 — Preparation & scaffolding ✅

- [x] Kickoff answers captured (purpose, stack, style, hosting, language, remote)
- [x] STEM Racing researched and summarized (`docs/competition.md`)
- [x] Project brief written (`docs/brief.md`)
- [x] Design direction & starting design system documented (`docs/design-system.md`)
- [x] Content source of truth + gap list created (`docs/content.md`)
- [x] Repository initialized, `origin` connected to `https://github.com/Burak599/RedBal-website.git`
- [x] Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 scaffolded in `src/`
- [x] Scripts: `dev`, `build`, `start`, `lint`, `typecheck`
- [x] `AGENTS.md` project guide for coding agents
- [x] OpenCode helpers: `/verify` command, `site-reviewer` and `content-editor` subagents, `opencode.json`
- [x] CI workflow (`.github/workflows/ci.yml`): lint + typecheck + build on push/PR
- [x] README with setup, scripts, structure, deployment notes
- [x] Baseline commit pushed to `main`

## Phase 1 — Content intake (in progress)

**Confirmed (2026-12-25 follow-up):**

- [x] Category / class: **Secondary — Professional**; season: **2027**
- [x] Location / school: **İzmir, Türkiye — Bornova Anadolu Lisesi**; team size: **6 students**
- [x] Sitemap confirmed: multi-page — Home, Team, The Car, Journey, Sponsors, Contact
- [x] Contact channel confirmed: email (`mailto:`)
- [x] Team has a logo and social media accounts (files/links pending)
- [x] Verified facts recorded in `docs/content.md` §1

**Still needed from the team** (see `docs/content.md` §2 for the full checklist):

- [ ] Logo files (SVG/PNG) and official brand colors/fonts, if defined
- [ ] Social media links + public contact email address
- [ ] Names/display names and roles for the 6 members (plus optional bios, mentor, team story, founding year)
- [ ] Car / engineering facts, season 2027 milestones, results only if confirmed
- [ ] Photos / renders (with permissions); sponsor info or confirmation that there are none yet
- [ ] Confirm the "Bal" name story and what member info/photos may be public

> **Exit criteria:** every fact needed for Home is verified in `docs/content.md`; logo/email/socials received or explicitly deferred so no `TODO(content)` reaches production.

## Phase 2 — Design system implementation

- [ ] Implement palette, fonts and tokens in `src/app/globals.css` (`@theme`) + `src/app/layout.tsx`
- [ ] Build UI primitives in `src/components/ui/`: `Button`, `Badge`, `SectionHeading`, `Card`, `StatCard`, `PillLink`
- [ ] Build layout components: `Navbar` (accessible mobile menu), `Footer`, skip link
- [ ] Create signature decorative motifs as reusable, `aria-hidden` components (honeycomb pattern, speed stripes, checker strip, sticker badge)
- [ ] On-brand monogram/icon placeholder (`src/app/icon.svg`) and site metadata / OG image foundation
- [ ] Quick visual QA of the primitives on a kitchen-sink preview route or the home page

> **Exit criteria:** primitives follow `docs/design-system.md`, keyboard focus visible, reduced motion respected.

## Phase 3 — Home page (first real page)

- [ ] Data modules for confirmed content (`src/data/site.ts`, `team.ts`, `timeline.ts`, `sponsors.ts`, …)
- [ ] Hero with strong headline, CTAs and colorful signature visual
- [ ] "What is STEM Racing?" explainer (per `docs/competition.md`)
- [ ] RedBal intro + team preview
- [ ] Engineering / car teaser
- [ ] Verified stats strip (placeholder-safe if data is pending)
- [ ] Sponsors strip / "Become a sponsor" CTA
- [ ] Contact CTA + footer
- [ ] Responsive QA at 360 / 768 / 1024 / 1440 px; keyboard & reduced-motion QA
- [ ] Lighthouse mobile check (target ≥ 90)

> **Exit criteria:** Home is complete, accurate, accessible, fast, and contains no visible placeholder text.

## Phase 4 — Additional pages

- [ ] `/team` — member cards, mentor(s), team story
- [ ] `/car` — design & engineering process, specs, gallery
- [ ] `/journey` — STEM Racing explainer, timeline, results
- [ ] `/sponsors` — why sponsor, tiers, current sponsors, CTA
- [ ] `/contact` — contact route, socials (if public)
- [ ] Shared metadata, sitemap (`src/app/sitemap.ts`), robots (`src/app/robots.ts`)

> Scope per page follows `docs/brief.md` §5; drop or merge routes the team does not need.

## Phase 5 — Polish & launch

- [ ] Real assets integrated (logo, favicon, photos, sponsor logos, OG image)
- [ ] Final copy edit pass with `content-editor` (English, tone, no unverified claims)
- [ ] Accessibility audit (keyboard, contrast, landmarks, reduced motion) with `site-reviewer`
- [ ] Performance audit & fixes
- [ ] Vercel project connected, production branch `main`, custom domain (if any), env vars in Vercel dashboard
- [ ] Post-deploy smoke test: all routes, links, socials, metadata/OG preview
- [ ] Remove `TODO(content)` markers; verify zero remain (`grep -r "TODO(content)" src public`)

## Backlog / ideas (not committed)

- Sponsor media kit download (PDF)
- Short team intro video or animated car render
- News/updates section (only if the team will maintain it)
- Turkish language toggle (not in v1 — site language is English)

## Decision log

| Date | Decision | Source |
| --- | --- | --- |
| 2026-12-25 | Team: RedBal; competition: STEM Racing; site language: English | Team kickoff answers |
| 2026-12-25 | Stack: Next.js (App Router) + React + TypeScript + Tailwind CSS | Team kickoff answers |
| 2026-12-25 | Visual direction: colorful and lively → "Honeycomb at high speed" concept | Team kickoff answers + design doc |
| 2026-12-25 | Hosting: Vercel; remote: `github.com/Burak599/RedBal-website` | Team kickoff answers |
| 2026-12-25 | Next.js 16.5.3 / React 19.3.1 / Tailwind CSS 4.3.3 scaffolded via `create-next-app` (empty, src-dir, App Router, ESLint) | Preparation |
| 2026-12-25 | Team profile: Secondary — Professional · season 2027 · İzmir, Türkiye · Bornova Anadolu Lisesi · 6 students | Team follow-up answers |
| 2026-12-25 | Site structure: multi-page (Home, Team, The Car, Journey, Sponsors, Contact); contact via email `mailto:` | Team follow-up answers |
| 2026-12-25 | Assets: team logo + social accounts exist (pending files/links); no photos, renders or sponsor logos yet | Team follow-up answers |
| 2026-12-25 | "Bal" meaning unconfirmed (school initials BAL vs Turkish _bal_/honey) → honeycomb treated as visual theme only; no name-story/honey puns in shipped copy until confirmed | Risk note |
| 2026-12-25 | `typecheck` script = `next typegen && tsc --noEmit` so route types exist on a fresh checkout/CI | CI verification |
