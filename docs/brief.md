# Project Brief — RedBal Website

> Status: **Confirmed for build** · Last updated: 2026-12-25
> Confirmed with the team at kickoff (2026-12-25). Remaining content gaps are tracked in `docs/content.md` §2.

## 1. Snapshot

| | |
| --- | --- |
| Team | **RedBal** |
| Competition | **STEM Racing** (formerly F1 in Schools) |
| Category / class | **Secondary — Professional** |
| Season | **2027** |
| Location | **İzmir, Türkiye** |
| School | **Bornova Anadolu Lisesi** |
| Team size | **6 students** |
| Site language | English |
| Visual direction | Black / yellow / red, STEM Racing-inspired motorsport look — see `docs/design-system.md` |
| Site structure | **Multi-page:** Home · Team · The Car · Journey · Sponsors · Contact |
| Contact channel | Email (`mailto:`) |
| Tech stack | Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 |
| Hosting | Vercel |
| Repository | https://github.com/Burak599/RedBal-website |

## 2. Purpose

The website is RedBal's public home on the web. It should:

1. **Introduce the team** — who we are, our six members, our roles and our story as a STEM Racing team from İzmir.
2. **Show the engineering** — how we design, analyse, manufacture, test and race our miniature Formula 1-style car.
3. **Build credibility** — present our category (Secondary — Professional), project work and journey clearly and honestly.
4. **Attract support** — make it easy for sponsors, schools and partners to understand the team and get in touch by email.
5. **Inspire** — get other students excited about STEM, engineering and motorsport.

## 3. Audience

| Audience | What they need from the site |
| --- | --- |
| Judges & competition visitors | Clear overview of team, car, roles and project work |
| Potential sponsors / industry partners | Professional impression, team story, easy email contact |
| Students, teachers and parents | Understand what STEM Racing is and what the team does |
| General public / social media visitors | Fast, engaging, shareable introduction |

Primary device: **mobile** (most visitors arrive from social links).

## 4. Tone & voice

- Energetic, confident, curious and friendly — matching the dark, high-contrast, motorsport visual direction.
- Engineering-minded: precise when talking about the car and process; never overclaim.
- Plain English for a broad audience; technical terms (CAD, CFD, CNC, etc.) explained on first use.
- Short sentences, active voice, concrete details. No corporate filler, no unverifiable superlatives.
- Every fact must come from `docs/content.md`; missing facts stay as clearly marked placeholders.

## 5. Information architecture (confirmed)

Multi-page site. Each route is a real page with its own metadata.

| Route | Page | Core content |
| --- | --- | --- |
| `/` | Home | Hero, intro to RedBal + STEM Racing, highlight stats, car teaser, team teaser, sponsors strip, email CTA |
| `/team` | Team | 6 member cards with roles, mentor(s), team story |
| `/car` | The Car | Design & engineering process: CAD, CFD, manufacturing, testing; car specs/gallery |
| `/journey` | Journey | What STEM Racing is, season 2027 timeline, competitions & results (only if confirmed) |
| `/sponsors` | Sponsors | Why sponsor RedBal, tiers/benefits, current sponsors (if any), email CTA |
| `/contact` | Contact | Email (`mailto:`) contact route, social links (when links are supplied) |

Homepage section outline:

1. **Hero** — team name, one-line value proposition, primary CTA ("Meet the team" / "Sponsor RedBal"), bold racing visual.
2. **What is STEM Racing?** — 2–3 sentence explainer + link to `/journey`.
3. **Meet RedBal** — quick team intro (6 members, Secondary — Professional, İzmir) + roles preview.
4. **Inside the car** — engineering highlights (CAD → CFD → make → test → race).
5. **Numbers that matter** — verified stats only (placeholders until facts arrive).
6. **Journey / results** — season 2027 highlights timeline preview (only confirmed milestones).
7. **Sponsors** — logo wall / "Become a sponsor" CTA.
8. **Footer** — nav, socials (when supplied), email, copyright.

## 6. Scope

### In scope (v1)

- Static multi-page website in English, fully responsive, accessible, SEO-ready.
- Content stored in typed data modules under `src/data/`.
- Contact via `mailto:` email link — no backend or contact-form service in v1.
- Vercel deployment from `main`.

### Out of scope (v1)

- E-commerce, payments, donations infrastructure.
- User accounts, authentication, dashboards.
- CMS / database (content lives in the repo).
- Multi-language support.
- Live race timing or third-party API integrations.

Any expansion goes through the team first and gets reflected in this brief.

## 7. Success criteria

- A visitor understands **who RedBal is**, **what STEM Racing is** and **how to email the team** within 30 seconds of landing.
- Looks intentional and motorsport-inspired (STEM Racing language, black/yellow/red) — not a generic template — on mobile and desktop.
- All shipped facts trace back to `docs/content.md`; zero placeholder text in production.
- Lighthouse (mobile) ≥ 90 for Performance, Accessibility, Best Practices and SEO (aspirational target).
- `npm run lint`, `npm run typecheck`, `npm run build` pass on every merge to `main`; CI green.

## 8. Constraints & open questions

- **Content gaps:** member names/roles, contact email, social links, logo file, photos, car details, milestones/results and sponsor information are still pending — tracked in `docs/content.md` §2.
- **Ready assets:** Instagram link and contact email are confirmed. Logo file, team/car photos, car renders and sponsor logos still need to be placed in `public/assets/` (see the guide there).
- **Brand assets:** palette in `docs/design-system.md` is a working black / yellow / red palette; official logo colors/fonts take priority when the logo arrives. "Bal" in RedBal = **BAL (Bornova Anadolu Lisesi)** — no honey/bee wordplay.
- **Sponsors:** sponsorship packages are ready but details have not been shared yet.
- **Story:** the English draft in `docs/content.md` §1.1 is live on the site and awaits final team sign-off.
- **Competition facts:** must be re-checked against `stemracing.com` before launch — rules, classes and event details change per season.
- **Legal/privacy:** competition rules and personal privacy may restrict what can be published about minors (full names, photos, ages). Default to what the team confirms in `docs/content.md` §2.6.
