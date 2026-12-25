# Project Brief — RedBal Website

> Status: **Draft for build** · Last updated: 2026-12-25
> Inputs from the team kickoff are marked as confirmed; items marked _proposed_ need team sign-off during content intake.

## 1. Snapshot

| | |
| --- | --- |
| Team | **RedBal** |
| Competition | **STEM Racing** (formerly F1 in Schools) |
| Site language | English |
| Visual direction | Colorful and lively — see `docs/design-system.md` |
| Tech stack | Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 |
| Hosting | Vercel |
| Repository | https://github.com/Burak599/RedBal-website |

## 2. Purpose

The website is RedBal's public home on the web. It should:

1. **Introduce the team** — who we are, our roles and our story as a STEM Racing team.
2. **Show the engineering** — how we design, analyse, manufacture, test and race our miniature Formula 1-style car.
3. **Build credibility** — present achievements, portfolio work and the team's journey clearly and honestly.
4. **Attract support** — make it easy for sponsors, schools and partners to understand the team and get in touch.
5. **Inspire** — get other students excited about STEM, engineering and motorsport.

## 3. Audience

| Audience | What they need from the site |
| --- | --- |
| Judges & competition visitors | Clear overview of team, car, roles and project work |
| Potential sponsors / industry partners | Professional impression, team story, contact route |
| Students, teachers and parents | Understand what STEM Racing is and what the team does |
| General public / social media visitors | Fast, engaging, shareable introduction |

Primary device: **mobile** (most visitors arrive from social links).

## 4. Tone & voice

- Energetic, confident, curious and friendly — matching the colorful, lively visual direction.
- Engineering-minded: precise when talking about the car and process; never overclaim.
- Plain English for a broad audience; technical terms (CAD, CFD, CNC, etc.) explained on first use.
- Short sentences, active voice, concrete details. No corporate filler, no unverifiable superlatives.
- Every fact must come from `docs/content.md`; missing facts stay as clearly marked placeholders.

## 5. Information architecture (proposed)

> _Proposed_ — confirm with the team before building pages. A single-page site with anchored sections is acceptable if content stays small; the sitemap below assumes separate routes.

| Route | Page | Core content |
| --- | --- | --- |
| `/` | Home | Hero, intro to RedBal + STEM Racing, highlight stats, car teaser, team teaser, sponsors strip, contact CTA |
| `/team` | Team | Member cards with roles, mentor(s), team story |
| `/car` | The Car | Design & engineering process: CAD, CFD, manufacturing, testing; car specs/gallery |
| `/journey` | Journey | What STEM Racing is, season timeline, competitions & results |
| `/sponsors` | Sponsors | Why sponsor RedBal, tiers/benefits, current sponsors, contact CTA |
| `/contact` | Contact | Contact route (email / form), social links, location (if public) |

Homepage section outline (_proposed_):

1. **Hero** — team name, one-line value proposition, primary CTA ("Meet the team" / "Sponsor us"), bold racing visual.
2. **What is STEM Racing?** — 2–3 sentence explainer + link.
3. **Meet RedBal** — quick team intro + roles preview.
4. **Inside the car** — engineering highlights (CAD → CFD → make → test → race).
5. **Numbers that matter** — key stats (only verified ones; placeholders until then).
6. **Journey / results** — season highlights timeline preview.
7. **Sponsors** — logo wall / "Become a sponsor" CTA.
8. **Footer** — nav, socials, contact, copyright.

## 6. Scope

### In scope (v1)

- Static informational website in English, fully responsive, accessible, SEO-ready.
- Content stored in typed data modules under `src/data/`.
- Contact via `mailto:` link or an external form/form service — no custom backend in v1.
- Vercel deployment from `main`.

### Out of scope (v1)

- E-commerce, payments, donations infrastructure.
- User accounts, authentication, dashboards.
- CMS / database (content lives in the repo).
- Multi-language support.
- Live race timing or third-party API integrations.

Any expansion goes through the team first and gets reflected in this brief.

## 7. Success criteria

- A visitor understands **who RedBal is**, **what STEM Racing is** and **how to contact/sponsor the team** within 30 seconds of landing.
- Looks intentional and colorful — not a generic template — on mobile and desktop.
- All shipped facts trace back to `docs/content.md`; zero placeholder text in production.
- Lighthouse (mobile) ≥ 90 for Performance, Accessibility, Best Practices and SEO (aspirational target).
- `npm run lint`, `npm run typecheck`, `npm run build` pass on every merge to `main`; CI green.

## 8. Constraints & open questions

- **Content gaps:** category/class, country/city/school, team members, mentor, car specs, results, sponsors, contact channels, logo and photos are not yet known — tracked in `docs/content.md`.
- **Brand assets:** no logo or color code supplied yet; starting palette lives in `docs/design-system.md`. If the team has an official logo, its colors take priority.
- **Competition facts:** must be re-checked against `stemracing.com` before launch — rules, classes and event details change per season.
- **Legal/privacy:** competition rules may restrict publishing certain information (e.g. minors' full names, personal contact details). Default to team role/nickname or first names unless the team confirms what may be public.
