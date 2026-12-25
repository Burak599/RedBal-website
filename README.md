# RedBal — STEM Racing Team Website

Official website for **RedBal**, the six-student **STEM Racing** (formerly F1 in Schools) team from **Bornova Anadolu Lisesi (BAL)** in İzmir, Türkiye — competing in the **Secondary — Professional** class for the **2027** season.

> **Status:** The full site is built and passing CI (lint, typecheck, build). Remaining before launch: official logo file + final brand colors, the six members' names/roles, car details, sponsorship package details, season 2027 milestones, and team sign-off on the story draft. Placeholders are tracked in [`docs/content.md`](docs/content.md) and the asset drop guide lives in [`public/assets/README.md`](public/assets/README.md).

## Pages

| Route | Page | Highlights |
| --- | --- | --- |
| `/` | Home | Hero with custom SVG race car, process ticker, What is STEM Racing?, fact strip, Meet RedBal, Inside the car, 2025→2027 journey preview, sponsorship CTA |
| `/team` | The Team | Team story, name meaning (Red + BAL), team sheet, six member cards, CTA |
| `/car` | The Car | Season 2027 build status, five-step engineering process, Professional class rulebook |
| `/journey` | Journey | Timeline (2025 → 2027), STEM Racing explainer, Regional → National → World Finals pathway |
| `/sponsors` | Sponsors | Why sponsor, where support goes, package CTA with prefilled email, partner wall, FAQs |
| `/contact` | Contact | Email card with copy button, Instagram, school/location, sponsor CTA |
| — | 404 | Custom "off track" page; plus generated OG image, `sitemap.xml`, `robots.txt` |

## Tech stack

| | |
| --- | --- |
| Framework | [Next.js 16.5](https://nextjs.org/) (App Router, React 19, Server Components first, Cache Components) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-first `@theme` tokens in `src/app/globals.css`) |
| Fonts | Titillium Web (italic display) + Barlow (body) via `next/font/google` (Latin + Latin Extended for Turkish characters) |
| Lint | ESLint 10 (`eslint-config-next`) |
| CI | GitHub Actions — install, lint, typecheck, build |
| Hosting | [Vercel](https://vercel.com/) (production branch `main`; no env vars required) |

No extra runtime dependencies beyond Next.js and React — motion is CSS-driven (scroll-driven reveal with graceful fallback, ticker, hover lifts). The visual language follows the official STEM Racing site (dark canvas, heavy italic display type, compact button radius, full-width colour bands) adapted to a **black / yellow / red** palette.

## Getting started

**Prerequisites:** Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Windows tip:** if PowerShell blocks `npm.ps1`, use `npm.cmd install` / `npm.cmd run dev`, or prefix with `cmd /c`.

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate Next.js route types (`next typegen`) + `tsc --noEmit` |

## Project structure

```text
src/
  app/
    layout.tsx, page.tsx, globals.css, icon.svg, opengraph-image.tsx
    sitemap.ts, robots.ts, not-found.tsx
    team/page.tsx · car/page.tsx · journey/page.tsx · sponsors/page.tsx · contact/page.tsx
  components/
    layout/     Navbar (accessible mobile menu), Footer, Logo (real logo slot + wordmark fallback)
    ui/         Button, Badge, Card, StatCard, ArrowLink, SectionHeading, Container,
                PageHeader, Ticker, Decorations, CopyEmailButton
    cards/      TeamMemberCard, TimelineItem, ProcessCard
    sections/   Hero, RaceCarArt (flat SVG illustration)
  data/         site.ts, team.ts, car.ts, journey.ts, sponsors.ts  ← single source of copy facts
  lib/          site-url.ts, utils.ts
public/assets/  brand/ · team/ · car/ · sponsors/ · og/   (see README there)
docs/           brief, design-system, content, competition, roadmap
.opencode/      agents (site-reviewer, content-editor) + commands (/verify, /review-ui)
.github/workflows/ci.yml
AGENTS.md       Project instructions for AI coding agents and contributors
```

## Content status & placeholders

Everything currently shipped is traceable to [`docs/content.md`](docs/content.md) §1. Items marked `TODO(content)` in `src/data/` are **temporary** and must be replaced or hidden before launch:

| Where | Placeholder | Needed from the team |
| --- | --- | --- |
| `src/data/site.ts` → `logo` | Wordmark fallback ("Red" + "Bal"); favicon is a temporary "RB" monogram | Official logo files in `public/assets/brand/` + final brand colors |
| `src/data/team.ts` → `teamMembers` | Six numbered cards ("Team member 01…", "Role to be announced") | Names/display names + roles for all six members (+ optional bios/fun facts/photos) |
| `src/data/team.ts` → `mentors` | Section hidden (empty list) | Mentor/teacher name(s) and role(s) |
| `src/data/team.ts` → `teamStoryParagraphs` | English draft from the team's raw text is live | Confirm the 2025/2026 years and wording |
| `src/data/car.ts` → `carProfile` | "In progress" status + generic process (competition-accurate) | Car name, design goal, verified specs, build photos/renders |
| `src/data/journey.ts` → `timelineEntries` | 2025 spark, 2026 founding, 2027 season | Season 2027 milestones, competitions, results (confirmed wording only) |
| `src/data/sponsors.ts` | "Packages ready — request the pack" + partner wall "Your logo here" | Package tiers/benefits (and whether prices are shown), current sponsors |

Quick audit commands:

```bash
grep -rn "TODO(content)" src public docs
grep -rniE "honey|honeycomb|bee" src public   # should return nothing (name "Bal" = BAL, Bornova Anadolu Lisesi)
```

## Adding the logo & brand colors

1. Drop the logo in `public/assets/brand/` (SVG preferred) and the square icon source if available.
2. In `src/data/site.ts`, set `logo: { src: "/assets/brand/logo.svg", width: 240, height: 56, alt: "RedBal logo" }`.
3. Update the brand tokens at the top of `src/app/globals.css` (`--color-yellow`, `--color-red`, `--color-ink` / `--color-panel` if needed), re-check contrast with [`docs/design-system.md`](docs/design-system.md) §2.3, and replace `src/app/icon.svg` with the official icon.
4. Update the palette table in `docs/design-system.md`.

## Environment variables

None are required. Optionally copy `.env.example` → `.env.local` and set `NEXT_PUBLIC_SITE_URL` for a custom domain; otherwise the Vercel production URL is detected automatically, with `http://localhost:3000` as the local fallback.

## CI & Vercel deployment

- Every push/PR to `main` runs `.github/workflows/ci.yml` (install → lint → typecheck → build).
- **Vercel:** Add New → Project → import `Burak599/RedBal-website` → Framework: Next.js (auto), Root `.`, Build `npm run build`, Node 22.x → Deploy. Production branch `main`; no environment variables needed. Every push to `main` then deploys automatically.

## Documentation

| Document | What's inside |
| --- | --- |
| [`docs/brief.md`](docs/brief.md) | Goals, audience, tone, confirmed sitemap, scope, success criteria |
| [`docs/design-system.md`](docs/design-system.md) | STEM Racing-inspired black / yellow / red direction, palette tokens & contrast pairs, typography, motion, a11y |
| [`docs/content.md`](docs/content.md) | Verified team facts, English story draft, everything still needed from the team |
| [`docs/competition.md`](docs/competition.md) | STEM Racing reference for accurate copy |
| [`docs/roadmap.md`](docs/roadmap.md) | Phases, checklists, QA snapshot, decision log |
| [`AGENTS.md`](AGENTS.md) | Coding conventions, commands, definition of done |

### Working with AI agents (OpenCode)

- `AGENTS.md` is loaded automatically and points to `docs/`.
- `/verify` runs lint, typecheck and production build.
- `site-reviewer` subagent + `/review-ui` — accessibility, responsive, performance and design-system review.
- `content-editor` subagent — accuracy, tone and language audit of site copy.

## License

[MIT](LICENSE) © 2026 Burak599
