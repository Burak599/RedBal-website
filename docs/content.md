# Content Source of Truth — RedBal

> Last updated: 2026-12-25
> **Rule:** Anything not listed under "Verified facts" is unknown. Never invent names, results, sponsors, statistics, quotes, dates or contact details. Put a `TODO(content)` placeholder in the UI/data and add the missing item here.

## 1. Verified facts (from the team)

| Fact | Value |
| --- | --- |
| Team name | **RedBal** |
| Competition | **STEM Racing** (formerly F1 in Schools) |
| Category / class | **Secondary — Professional** (ages 11–19) |
| Season | **2027** |
| Location | **İzmir, Türkiye** |
| School | **Bornova Anadolu Lisesi** |
| Team size | **6 students** |
| Site language | **English** (all pages and metadata) |
| Visual direction | **Colorful and lively** (see `docs/design-system.md`) |
| Site structure | **Multi-page:** Home, Team, The Car, Journey, Sponsors, Contact |
| Contact channel | **Email via `mailto:`** (address still needed) |
| Hosting | **Vercel** |
| Repository | https://github.com/Burak599/RedBal-website |

**Ready assets (files pending):** team logo exists and social media accounts exist — send the logo file and profile links. No team photos, car renders, sponsor logos or contact email address have been supplied yet.

**Team members:** 6 students; names, display names and roles are still to be provided. Until then use placeholders (`TODO(content)`) in `src/data/team.ts` — never fill them with made-up names.

**Name story — UNCONFIRMED:** "RedBal" may combine _"Red"_ with the school initials **BAL** (Bornova Anadolu Lisesi), or with _"bal"_ (Turkish for honey). Neither interpretation is confirmed. **Do not print either story as fact and do not build shipped copy or puns on "honey"** until the team confirms. (Visual palette/motifs are a design choice, not a claim about the name.)

### 1.1 What Secondary — Professional means

From `docs/competition.md` (verify details on `stemracing.com` before launch):

- Most advanced Secondary class (ages 11–19), with near-total design freedom.
- Students develop all components (wheels, wings, …); the car body is CNC-machined from the official STEM Racing model block.
- Project work: 10-page Design & Engineering portfolio, 10-page Enterprise portfolio, 10-minute verbal presentation, strong brand identity.
- Pathway: Regional Finals → National Finals → World Finals.

**Never claim** that RedBal has qualified, competed or won at any level unless the team confirms it below.

## 2. Still needed from the team

Each item below blocks final copy. Until answered, use `TODO(content)` and keep the unfinished section out of production.

### 2.1 People & story

- [ ] Names or display names + roles for all **6** team members (e.g. Team Manager, Design Engineer, Manufacturing Engineer, Graphic Designer, Resource Manager, Enterprise Lead — exact roles from the team)
- [ ] Optional short bios / fun facts per member
- [ ] Mentor / teacher / coach name(s) and role(s)
- [ ] Founding year / years active (do not assume from "season 2027")
- [ ] Team story: how and why RedBal was formed (2–4 team-approved sentences)
- [ ] Mission / motto / tagline (optional; agent may draft for approval)
- [ ] Confirmation of what may be published about team members (minors' full names vs nicknames, photos, ages)

### 2.2 Brand assets & links

- [ ] Logo files (SVG preferred + high-res PNG) and any official brand colors/fonts or usage rules
- [ ] Social media profile links (Instagram, YouTube, TikTok, LinkedIn, GitHub, …)
- [ ] **Public contact email address** for the `mailto:` link (monitored inbox)
- [ ] Domain name / canonical site URL (if known yet; otherwise use the Vercel URL when created)

### 2.3 The car & engineering

- [ ] Car name, concept and design goal
- [ ] Process details: CAD software (Autodesk Fusion?), CFD analysis/iterations (Ansys?), manufacturing method and testing
- [ ] Verified specs (dimensions, weight, materials, wing/component details, best race time) — only numbers the team can back up
- [ ] Portfolio / enterprise highlights that are allowed to be public
- [ ] Photos, CAD renders, CFD images, workshop and team photos (with permission from everyone shown)

### 2.4 Journey & achievements

- [ ] Competitions entered, dates, stages reached (Regional / National / World Finals)
- [ ] Awards and placings (exact official wording of each award)
- [ ] Key milestones for a timeline (e.g. "Team founded — Month YYYY", "Car reveal — Month YYYY")
- [ ] Partners / supporters to thank

### 2.5 Sponsors

- [ ] Current sponsors / partners and logos (with permission to display), or confirm "no sponsors yet — seeking sponsors"
- [ ] Sponsor packages / tiers / benefits (text or PDF)
- [ ] Press kit / sponsor deck link (optional)
- [ ] Public phone / address / map — only if meant to be public

### 2.6 Legal / privacy

- [ ] Confirmation on publishing team-member names and photos (minors)
- [ ] Whether competition rules restrict publishing technical designs or results before/after events

## 3. Copy style guide

- **Language:** English (site copy). **Length:** short, scannable; hero headline ≤ 8 words, lead ≤ 30 words.
- **Proper nouns:**
  - `RedBal` (capital R, capital B, no space).
  - `STEM Racing (formerly F1 in Schools)` at first mention per page, then `STEM Racing`.
  - `Bornova Anadolu Lisesi` (official spelling) and `İzmir, Türkiye` — keep Turkish characters; be consistent. Do not abbreviate to "BAL" unless the team confirms.
  - Do not claim affiliation with Formula 1, STEM Racing or Aramco beyond describing the competition.
- **Category & season:** `Secondary — Professional` class; `2027 season`. Do not claim qualification, results or awards unless confirmed.
- **Consistent terms:** "miniature racing car" (not "toy car"); "Design & Engineering portfolio" spelled out in prose; "CAD", "CFD", "CNC" expanded on first use on a page.
- **Numbers:** digits for data (e.g. "3rd place", "1.3 s"); dates as `Month YYYY` (e.g. "September 2026"). No unverified statistics.
- **Avoid:** "official", "world-class", "best team", "revolutionary" unless factually true and approved; emoji as decoration (use icons/shapes instead); exclamation-heavy hype; unexplained acronyms; unconfirmed wordplay on "Bal"/honey or "BAL".
- **Calls to action:** clear verbs — "Meet the team", "Explore the car", "Sponsor RedBal", "Get in touch".
- **Placeholders in UI:** internal only — `TODO(content)` in code/data, never visible in production. Before launch, no placeholder may remain.
- **Spelling:** British English default ("colour", "programme", "organise") — keep consistent; update here if the team prefers American English.

## 4. Data model guidance (for implementation)

Keep structured content in `src/data/` as typed arrays/objects, e.g.:

- `site.ts` — site metadata, navigation (Home, Team, The Car, Journey, Sponsors, Contact), contact email, socials
- `team.ts` — 6 members (`{ name, role, bio?, funFact?, image?, links? }`), mentors, story (all names `TODO(content)` until supplied)
- `car.ts` — specs, process steps, gallery items
- `timeline.ts` — `{ date, title, description, tag? }`
- `sponsors.ts` — `{ name, logo?, url?, tier }` (empty until confirmed; avoid fake sponsor names/logos)

Each placeholder entry carries `TODO(content)` in a comment or a dev-only list so nothing slips into production. When real content arrives, update this file first, then the data module.

## 5. Asset checklist (target files)

| Asset | Target location | Status |
| --- | --- | --- |
| Primary logo (SVG) | `public/logo.svg` | 🟡 exists — file not received yet |
| Logo mark / favicon | `src/app/icon.svg` | 🟡 derive from logo once received |
| Hero visual / team photo | `public/images/hero.*` | ❌ missing |
| Team member photos | `public/images/team/<name>.webp` | ❌ missing |
| Car renders / CFD / workshop photos | `public/images/car/*` | ❌ missing |
| Sponsor logos | `public/images/sponsors/*` | ❌ missing |
| Open Graph image (1200×630) | `src/app/opengraph-image.tsx` or `public/og.png` | ❌ missing |
| Social links | `src/data/site.ts` | 🟡 accounts exist — links not received yet |

## 6. Next action

Build the shared design system and the **Home page** next (hero + STEM Racing explainer + RedBal intro + CTA). Keep the 6 member names/roles, contact email, logo file and social links as `TODO(content)` placeholders until the team sends them.
