# AGENTS.md — RedBal Website

Project guide for AI coding agents (OpenCode, Cursor, Copilot, Claude Code, …) and human contributors.
Read this file before changing anything in the repository.

## Project at a glance

- **What:** Official website for **RedBal**, a 6-student team from **Bornova Anadolu Lisesi, İzmir, Türkiye** competing in **STEM Racing** (formerly F1 in Schools) — the global STEM competition where students design, engineer, brand and race miniature Formula 1-style cars. RedBal competes in the **Secondary — Professional** class, season **2027**.
- **Site:** Multi-page — Home, Team, The Car, Journey, Sponsors, Contact (contact via `mailto:`).
- **Site language:** English only. Every shipped UI string, page title and metadata field must be English.
- **Contact:** `rebalracing@gmail.com` (`mailto:`) · Instagram [@bal_bbmyt](https://www.instagram.com/bal_bbmyt).
- **Visual direction:** STEM Racing-inspired motorsport look in **black, yellow and red** — near-black canvas, heavy italic uppercase display type, yellow/red colour bands, racing slashes and checker strips. No honey/bee motifs: **"Bal" = BAL, the initials of Bornova Anadolu Lisesi.** Details in `docs/design-system.md`; final brand colours wait for the official logo file.
- **Stack:** Next.js 16 (App Router, React 19, Server Components first), TypeScript (strict), Tailwind CSS v4, ESLint. Node.js 20.9+.
- **Deploy:** Vercel, production branch `main`.
- **Repo:** https://github.com/Burak599/RedBal-website

## Sources of truth

Read the relevant docs before making changes:

| File | Purpose |
| --- | --- |
| `docs/brief.md` | Goals, audience, proposed sitemap, scope, tone |
| `docs/design-system.md` | Visual direction, palette, typography, motion, accessibility |
| `docs/content.md` | Verified facts about RedBal + known gaps / placeholders |
| `docs/competition.md` | Background on STEM Racing (accuracy reference for copy) |
| `docs/roadmap.md` | Phases and progress checklist |

If the user's latest instruction conflicts with these docs, follow the user and update the docs in the same change.
`docs/content.md` is the single source of truth for team facts: **never invent content that is missing there.**

## Commands

| Task | Command |
| --- | --- |
| Dev server | `npm run dev` → http://localhost:3000 |
| Production build | `npm run build` |
| Start production server | `npm run start` |
| Lint | `npm run lint` |
| Type check | `npm run typecheck` |

Windows note: if PowerShell blocks `npm.ps1` (execution policy), use `npm.cmd run <script>` or `cmd /c "npm run <script>"`.

## Intended project structure

```text
src/
  app/              App Router: layout.tsx, page.tsx, globals.css, route folders
  components/
    ui/             Reusable primitives (Button, Badge, SectionHeading, Card, …)
    layout/         Navbar, Footer, MobileMenu, …
    sections/       Composed page sections (Hero, TeamGrid, SponsorWall, …)
  data/             Typed content/config objects (team, sponsors, timeline, site)
  lib/              Helpers, constants, utilities
public/             Logo, team photos, OG image, static assets
docs/               Project brief, design system, content, roadmap, competition
.opencode/          Project agents and commands (see "Agent helpers")
.github/workflows/  CI (lint + typecheck + build)
```

Create folders only when needed; keep the structure consistent once they exist.

## Code conventions

- **Components:** Server Components by default. Add `"use client"` only to small leaf components that truly need state, effects or event handlers. Keep `page.tsx` / `layout.tsx` thin and declarative.
- **TypeScript:** strict mode; no `any`; explicit prop types. Put shared types next to the data they describe.
- **Styling:** Tailwind CSS v4 utilities only. Design tokens live in `src/app/globals.css` inside `@theme` (e.g. `--color-yellow` → `bg-yellow`, `--color-red` → `bg-red`, `--color-panel` → `bg-panel`). Do **not** scatter raw hex values, arbitrary magic numbers or one-off CSS files in components — extend the tokens instead. Use the contrast rules in `docs/design-system.md` §2 (e.g. never plain red for small text on dark — use `red-bright`; ink text on yellow surfaces).
- **Content:** All team facts come from `docs/content.md`. Keep structured copy (team members, sponsors, timeline, stats, FAQ) in `src/data/*`; a section component should not hard-code facts. Proper nouns: `RedBal`; write `STEM Racing (formerly F1 in Schools)` at the first mention on a page, then `STEM Racing`.
- **Placeholders:** Unknown fact → central placeholder marked `TODO(content)` (e.g. `Team member — TODO(content)`) and logged in `docs/content.md`. Never invent names, placings, sponsors, statistics, quotes or dates.
- **Images & assets:** Use only assets provided by the team or created for this project; never hotlink random images. Use `next/image` with meaningful `alt` (`alt=""` when decorative), known dimensions, and `priority` only for the LCP image. Until real photos/logo exist, build on-brand CSS/SVG placeholders — never fake photos of people or fake award graphics.
- **Fonts:** Load via `next/font` (no external `<link>` to font CDNs, no layout shift).

## Design & UX rules (non-negotiable)

- Mobile-first responsive; verify at ~360px, 768px, 1024px and 1440px. No horizontal overflow; tap targets ≥ 44px.
- Accessibility: semantic landmarks (`header`, `nav`, `main`, `footer`), one `<h1>` per page, logical heading order, skip link, visible `:focus-visible`, real `<button>` / `<a>` elements, text contrast ≥ 4.5:1 (≥ 3:1 for large text), never color alone to convey meaning, decorative visuals `aria-hidden`.
- Motion: purposeful and lightweight; respect `prefers-reduced-motion: reduce`; no scroll-jacking, autoplay audio or heavy parallax.
- Performance: minimal client JS, lazy-load below-the-fold media, avoid large animation libraries unless clearly justified. Aim for Lighthouse ≥ 90 on mobile.
- SEO: unique `title` + `description` per route via the Metadata API; Open Graph/Twitter images; add `sitemap.ts` / `robots.ts` once multiple routes exist; descriptive link text.

## Git & workflow

- `main` is the deploy branch. Use short-lived branches when working on larger features: `feat/…`, `fix/…`, `docs/…`, `chore/…`.
- Commit messages: Conventional Commits — `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `chore:`.
- Keep commits focused; do not mix unrelated refactors with feature work.
- Never commit `node_modules/`, `.next/`, `.env*` secrets or local tooling files. Document new env vars in `.env.example` (names only, no real values).
- Do not rewrite history, force-push, create releases/tags, or deploy without an explicit request from the user.
- Do not edit `LICENSE`.
- When facts, scope or design decisions change, update the relevant file in `docs/` in the same change. Tick items in `docs/roadmap.md` as they are completed.

## Definition of done

Before calling a task finished:

1. `npm run lint` passes.
2. `npm run typecheck` passes.
3. `npm run build` passes.
4. UI change checked at mobile + desktop widths; keyboard focus works; reduced motion respected.
5. No invented content; all shipped copy is English; docs updated when needed.
6. Changes committed on the working branch with a clear Conventional Commit message.

> Do not push (`git push`) or deploy unless the user asks for it.

## Agent helpers

- `/verify` — runs lint, typecheck and production build, then reports/fixes failures.
- `site-reviewer` subagent — read-only review of UI changes for accessibility, responsiveness, performance and design-system adherence.
- `content-editor` subagent — read-only audit of English copy against `docs/content.md`, tone and consistency.

## Communication

- The team usually writes in Turkish; reply in the language the user uses.
- All repository artifacts — UI copy, code, comments, commits, docs — are written in English.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
