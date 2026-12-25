# Content Source of Truth — RedBal

> Last updated: 2026-12-25
> **Rule:** Anything not listed under "Verified facts" is unknown. Never invent names, results, sponsors, statistics, quotes, dates or contact details. Put a `TODO(content)` placeholder in the UI/data and add the missing item here.

## 1. Verified facts (from the team)

| Fact | Value |
| --- | --- |
| Team name | **RedBal** |
| Name origin | **"Red" + "BAL"** — BAL is the initials of **Bornova Anadolu Lisesi**. Do **not** use honey/bee references or "bal" (honey) wordplay. |
| Competition | **STEM Racing** (formerly F1 in Schools) |
| Category / class | **Secondary — Professional** (ages 11–19) |
| Season | **2027** |
| Founded | **2026** |
| Location | **İzmir, Türkiye** |
| School | **Bornova Anadolu Lisesi** (BAL) |
| Team size | **6 students** |
| Site language | **English** (all pages and metadata) |
| Visual direction | **Black / yellow / red**, STEM Racing-inspired motorsport look; final brand colors pending the official logo |
| Site structure | **Multi-page:** Home, Team, The Car, Journey, Sponsors, Contact |
| Contact email | **rebalracing@gmail.com** (`mailto:`) |
| Instagram | **@bal_bbmyt** — https://www.instagram.com/bal_bbmyt |
| Hosting | **Vercel** (the team connects the repo in Vercel; production branch `main`) |
| Repository | https://github.com/Burak599/RedBal-website |

**Assets:** social media accounts + link received. Team logo exists (files still to be placed in `public/assets/brand/`). No team photos, car renders, sponsor logos or standalone OG image yet. Sponsorship packages are ready but the details have not been shared yet.

### 1.1 Team story (polished from the team's raw Turkish text — team to confirm)

> In 2025 we wanted to enter STEM Racing, but the competition was not yet available in Türkiye. When we learned it was launching here in 2026, we invited its representatives to our school and hosted a presentation for students. After a long selection process, we set out to build the strongest team our school could field. Today RedBal is a six-student team competing in the Secondary — Professional class for the 2027 season.

Name line:

> RedBal takes its name from "Red" and BAL, the initials of Bornova Anadolu Lisesi.

**Open check:** confirm the 2025/2026 years and the "representatives/presentation" wording with the team before final sign-off.

### 1.2 What Secondary — Professional means

From `docs/competition.md` (verify on `stemracing.com` before launch):

- Most advanced Secondary class (ages 11–19) with near-total design freedom.
- Students develop all components (wheels, wings, …); the car body is CNC-machined from the official STEM Racing model block.
- Project work: 10-page Design & Engineering portfolio, 10-page Enterprise portfolio, 10-minute verbal presentation, strong brand identity.
- Pathway: Regional Finals → National Finals → World Finals.

**Never claim** that RedBal has qualified, competed or won at any level unless the team confirms it.

## 2. Still needed from the team

### 2.1 People

- [ ] Names or display names + roles for all **6** team members (currently 6 placeholder cards on `/team`)
- [ ] Optional short bios / fun facts per member
- [ ] Mentor / teacher / coach name(s) and role(s) (section hidden until supplied)
- [ ] Confirmation of what may be published about team members (minors' names/nicknames, photos, ages)

### 2.2 Brand & assets

- [ ] Logo files in `public/assets/brand/` — SVG preferred + high-res PNG (square icon version for favicon if available)
- [ ] Official brand colors/fonts or usage rules, if defined → feeds the token values in `src/app/globals.css`
- [ ] Team photos, car renders, CAD/CFD/workshop images in `public/assets/team/` and `public/assets/car/`
- [ ] Domain name / canonical URL (optional; Vercel URL works until then)

### 2.3 The car & engineering

- [ ] Car name, concept and design goal
- [ ] RedBal-specific process details (software, CFD iterations, manufacturing, testing)
- [ ] Verified specs (dimensions, weight, materials, best race time) — only numbers the team can back up
- [ ] Portfolio / enterprise highlights that may be public
- [ ] Car photos / renders

### 2.4 Journey & achievements

- [ ] Season 2027 milestones and dates (competitions entered, stages reached)
- [ ] Awards and placings (exact official wording)
- [ ] Specific milestones beyond the 2025–2027 story timeline

### 2.5 Sponsors

- [ ] Sponsorship package details (tier names, benefits, whether prices are shown) — packages are ready but not yet shared
- [ ] Current sponsors / partners (names + logos, with permission) — page currently shows a "your logo here" partner slot and email CTA

### 2.6 Legal / privacy

- [ ] Confirmation on publishing team-member names and photos (minors)
- [ ] Whether competition rules restrict publishing technical designs or results before/after events

## 3. Copy style guide

- **Language:** English (site copy). **Length:** short, scannable; hero headline ≤ 8 words, lead ≤ 30 words.
- **Proper nouns:**
  - `RedBal` (capital R, capital B, no space).
  - `STEM Racing (formerly F1 in Schools)` at first mention per page, then `STEM Racing`.
  - `Bornova Anadolu Lisesi` (official spelling) and `İzmir, Türkiye` — keep Turkish characters; be consistent.
  - `BAL` may be used as the school's initials (and explains the name RedBal).
  - Do not claim affiliation with Formula 1, STEM Racing or Aramco beyond describing the competition.
- **Name:** `RedBal` = "Red" + BAL (Bornova Anadolu Lisesi). Never suggest honey, bees or "bal" wordplay.
- **Category & season:** `Secondary — Professional` class; `2027 season`. Do not claim qualification, results or awards unless confirmed.
- **Terms:** "miniature racing car" (not "toy car"), "Design & Engineering portfolio", "Enterprise portfolio"; expand CAD, CFD, CNC on first use per page.
- **Numbers:** digits for data (e.g. "3rd place", "1.3 s"); dates as `Month YYYY` (e.g. "September 2026").
- **Avoid:** "official", "world-class", "best team", "revolutionary" unless factually true and approved; decorative emoji (use shapes/icons); exclamation-heavy hype; unexplained acronyms.
- **Calls to action:** clear verbs — "Meet the team", "Explore the car", "Sponsor RedBal", "Get in touch", "Request the sponsor pack".
- **Placeholders:** internal only — `TODO(content)` in code/data, never in production. Before launch, no placeholder may remain visible.
- **Spelling:** British English ("colour", "programme", "organise") — keep consistent.

## 4. Data modules

Structured content lives in `src/data/`:

- `site.ts` — site metadata, navigation, contact email, Instagram, logo slot, story constants
- `team.ts` — 6 members (placeholder entries currently), story paragraphs
- `car.ts` — 5-step engineering process (generic STEM Racing Professional process), car profile/specs placeholders, gallery
- `journey.ts` — timeline entries (2025 spark, 2026 founding, 2027 season) and class facts
- `sponsors.ts` — support areas, FAQs, partner slots

Each placeholder carries a `TODO(content)` comment. When real content arrives, update this file first, then the matching module.

## 5. Asset checklist (target files)

| Asset | Target location | Status |
| --- | --- | --- |
| Primary logo (SVG/PNG) | `public/assets/brand/logo.svg` | 🟡 exists — awaiting file |
| Favicon | `src/app/icon.svg` | 🟡 temporary "RB" monogram placeholder |
| Team photos | `public/assets/team/` | ❌ missing |
| Car renders / CFD / workshop photos | `public/assets/car/` | ❌ missing |
| Sponsor logos | `public/assets/sponsors/` | ❌ missing |
| Open Graph image | `src/app/opengraph-image.tsx` | ✅ generated from tokens (uses text, no logo yet) |
| Social links | `src/data/site.ts` | ✅ Instagram link received; other profiles pending |

See `public/assets/README.md` for the drop-in guide.
