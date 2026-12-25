# Content Source of Truth — RedBal

> Last updated: 2026-12-25
> **Rule:** Anything not listed under "Verified facts" is unknown. Never invent names, results, sponsors, statistics, quotes, dates or contact details. Put a `TODO(content)` placeholder in the UI/data and add the missing item here.

## 1. Verified facts (from the team)

| Fact | Value |
| --- | --- |
| Team name | **RedBal** |
| Competition | **STEM Racing** (formerly F1 in Schools) |
| Site language | **English** (all pages and metadata) |
| Visual direction | **Colorful and lively** (see `docs/design-system.md`) |
| Hosting | **Vercel** |
| Repository | https://github.com/Burak599/RedBal-website |

Name story (working interpretation, confirm with the team before printing it as fact): "RedBal" reads as _Red_ + _Bal_ (Turkish for honey) — the basis for the red + honey visual direction.

## 2. Unknown — needs team input

Each item below is a blocker for shipped copy. Until answered, use the placeholder guidance and keep the section hidden behind a feature-level placeholder where needed.

### 2.1 Team profile

- [ ] Country / city (is the team in Türkiye? which city?)
- [ ] School / institution name (and whether it may be published)
- [ ] STEM Racing category & class — Discovery / Primary / Secondary (Entry · Development · Professional) / Advanced
- [ ] Season(s) / years active
- [ ] Team story: how and why RedBal was founded (2–4 sentences the team approves)
- [ ] Mission / motto / tagline (optional; we can draft one for approval)
- [ ] Team size, member names (or display names/nicknames if privacy is a concern), roles, short bios, fun facts
- [ ] Mentor / teacher / coach name(s) and role(s)
- [ ] Official team logo files (SVG preferred + PNG) and any brand colors/fonts
- [ ] Official team social links (Instagram, YouTube, TikTok, LinkedIn, GitHub, …)

### 2.2 The car / engineering

- [ ] Car name, concept and design goal
- [ ] Process details: CAD software used, CFD analysis/iterations, manufacturing method (CNC / 3D print / hand-carved), testing results
- [ ] Verified specs (dimensions, weight, materials, wing/component details, best race time) — only numbers the team can back up
- [ ] Portfolio / enterprise work highlights (without publishing confidential material or material that breaks competition rules)
- [ ] Photos, CAD renders, CFD images, workshop/team photos (with permission from everyone in the photo)

### 2.3 Achievements & journey

- [ ] Competitions entered, dates, stages reached (regional / national / world finals)
- [ ] Awards and placings (exact wording of each award)
- [ ] Key milestones for a timeline (e.g. "Team founded — Mon YYYY")
- [ ] Partner / supporter names

### 2.4 Sponsors & contact

- [ ] Current sponsors / partners (logos + permission to display)
- [ ] Sponsor packages / tiers / benefits (text or PDF)
- [ ] Contact email (public, monitored), phone (only if meant to be public)
- [ ] Contact form provider (if any) or simply `mailto:`
- [ ] Location info for a contact section / map (only if public)
- [ ] Press kit link (optional)

### 2.5 Legal / privacy

- [ ] Confirmation of what may be published about team members (minors' full names, photos, ages)
- [ ] Whether competition rules restrict publishing technical designs before/after events
- [ ] Domain name (e.g. `redbal.com` / `redbalracing.com`) and canonical URL for metadata

## 3. Copy style guide

- **Language:** English (site copy). **Length:** short, scannable; hero headline ≤ 8 words, lead ≤ 30 words.
- **Proper nouns:** `RedBal` (capital R, capital B, no space); `STEM Racing` (two words); first mention per page: `STEM Racing (formerly F1 in Schools)`, then `STEM Racing`. Do not claim official affiliation with Formula 1 beyond describing the competition's history.
- **Consistent terms:** "miniature racing car" (not "toy car"); "Design & Engineering process" spelled out in prose; "CAD", "CFD", "CNC" expanded on first use on a page.
- **Numbers:** digits for data (e.g. "3rd place", "1.3 s"); dates as `Month YYYY` (e.g. "September 2026"). No unverified statistics.
- **Avoid:** "official", "world-class", "best team", "revolutionary" unless factually true and approved; emoji as decoration (use icons/shapes instead); exclamation-heavy hype; unexplained acronyms.
- **Calls to action:** clear verbs — "Meet the team", "Explore the car", "Sponsor RedBal", "Get in touch".
- **Placeholders in UI:** internal only — `TODO(content)` in code/data, never visible in production. Before launch, no placeholder may remain.
- **American vs Oxford spelling:** choose one and stay consistent — recommended: British English ("colour", "programme", "organise") unless the team prefers American. Document the choice here once decided. _Recommended default: British English._

## 4. Data model guidance (for implementation)

Keep structured content in `src/data/` as typed arrays/objects, e.g.:

- `team.ts` — members (`{ name, role, bio, funFact, image?, links? }`), mentors, story
- `car.ts` — specs, process steps, gallery items
- `timeline.ts` — `{ date, title, description, tag? }`
- `sponsors.ts` — `{ name, logo?, url?, tier }`
- `site.ts` — contact email, socials, navigation, site metadata (title/description/url)

Each placeholder entry carries `TODO(content)` in a comment or a visible dev-only list so nothing slips into production. When real content arrives, update this file first, then the data module.

## 5. Asset checklist (target files)

| Asset | Target location | Status |
| --- | --- | --- |
| Primary logo (SVG) | `public/logo.svg` | ❌ missing |
| Logo mark / favicon | `src/app/icon.svg` (or `public/favicon.ico`) | ❌ missing |
| Hero visual / team photo | `public/images/hero.*` | ❌ missing |
| Team member photos | `public/images/team/<name>.webp` | ❌ missing |
| Car renders / CFD / workshop photos | `public/images/car/*` | ❌ missing |
| Sponsor logos | `public/images/sponsors/*` | ❌ missing |
| Open Graph image (1200×630) | `src/app/opengraph-image.tsx` or `public/og.png` | ❌ missing |

> The default Next.js starter favicon was removed with the generated scaffold; create `src/app/icon.svg` once the team has a mark (until then, an on-brand generated "RB" monogram is acceptable placeholder).

## 6. Next action

Send the completed answers to §2 to the developer/agent; the first build phase starts with Home (hero + STEM Racing explainer + RedBal intro + CTA), using this file as the only source of facts.
