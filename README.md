# RedBal — STEM Racing Team Website

Official website for **RedBal**, a team competing in **[STEM Racing](https://www.stemracing.com/)** (formerly F1 in Schools) — the global STEM competition where students design, engineer, brand and race miniature Formula 1-style cars.

> **Status:** Preparation complete — design system, content plan and agent tooling are in place; pages are built in the next phase. See [`docs/roadmap.md`](docs/roadmap.md).

## Tech stack

| | |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, React 19, Server Components first) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-first `@theme` tokens) |
| Lint | ESLint 10 (`eslint-config-next`) |
| CI | GitHub Actions — lint, typecheck, build |
| Hosting | [Vercel](https://vercel.com/) (planned) |

## Getting started

**Prerequisites:** Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Windows tip:** if PowerShell blocks `npm.ps1` because of the execution policy, run `npm.cmd install` / `npm.cmd run dev`, or prefix with `cmd /c`.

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
  app/              App Router: layout, home page, global styles (routes added in later phases)
  components/       ui/ primitives · layout/ navbar & footer · sections/ page sections  (to be created)
  data/             Typed content objects — single source of copy facts                    (to be created)
  lib/              Helpers and constants                                                    (to be created)
public/             Logo, photos, OG image and other static assets                         (to be created)
docs/               Brief, design system, content source of truth, competition notes, roadmap
.opencode/          Project agents and commands for OpenCode
.github/workflows/  CI pipeline
AGENTS.md           Project instructions for AI coding agents and contributors
```

## Documentation

| Document | What's inside |
| --- | --- |
| [`docs/brief.md`](docs/brief.md) | Goals, audience, tone, proposed sitemap, scope, success criteria |
| [`docs/design-system.md`](docs/design-system.md) | "Honeycomb at high speed" direction, palette, typography, motion, a11y |
| [`docs/content.md`](docs/content.md) | Verified team facts + everything still needed from the team |
| [`docs/competition.md`](docs/competition.md) | STEM Racing reference for accurate copy |
| [`docs/roadmap.md`](docs/roadmap.md) | Phases, checklists, decision log |
| [`AGENTS.md`](AGENTS.md) | Coding conventions, commands, definition of done |

### Working with AI agents (OpenCode)

- `AGENTS.md` is loaded automatically and points to `docs/`.
- `/verify` runs lint, typecheck and production build.
- `site-reviewer` subagent — accessibility, responsive, performance and design-system review.
- `/review-ui` — runs the `site-reviewer` on the current changes.
- `content-editor` subagent — accuracy, tone and language audit of site copy.

## Content status

Team facts currently confirmed: name **RedBal**, competition **STEM Racing**, site language **English**, visual direction **colorful & lively**, hosting **Vercel**.

Everything else (category/class, school, members, car details, results, sponsors, contact, logo, photos) is still open — the full checklist lives in [`docs/content.md`](docs/content.md) §2. Until then, code must use `TODO(content)` placeholders and never invent facts.

## CI & deployment

- Every push/PR to `main` runs `.github/workflows/ci.yml` (install → lint → typecheck → build).
- **Vercel:** import `Burak599/RedBal-website`, keep the default Next.js settings, production branch `main`. No environment variables are required at this time.

## License

[MIT](LICENSE) © 2026 Burak599
