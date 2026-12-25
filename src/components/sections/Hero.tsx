import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { RaceCarArt } from "./RaceCarArt";

const heroFacts = [
  `${siteConfig.teamSize} students`,
  `Founded ${siteConfig.founded}`,
  siteConfig.school,
  siteConfig.location,
];

export function Hero() {
  return (
    <section className="racing-grid relative overflow-hidden bg-ink text-white">
      {/* Red glow + soft bottom fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full bg-red/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent"
      />

      <Container className="relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge tone="yellow">Season {siteConfig.season}</Badge>
            <Badge tone="outline">{siteConfig.className}</Badge>
          </div>

          <h1 className="text-display-xl mt-6">
            Fast by design.
            <br />
            <span className="text-yellow">Red</span> by name.
          </h1>

          <div
            aria-hidden="true"
            className="mt-6 flex items-center gap-1.5"
          >
            <span className="h-2.5 w-16 -skew-x-[18deg] bg-red" />
            <span className="h-2.5 w-8 -skew-x-[18deg] bg-yellow" />
            <span className="h-2.5 w-4 -skew-x-[18deg] bg-white" />
          </div>

          <p className="text-lead mt-6 max-w-xl text-muted">
            RedBal is the {siteConfig.competition} (formerly{" "}
            {siteConfig.competitionFormerly}) team from {siteConfig.school} in{" "}
            {siteConfig.location} — six students designing, engineering and
            racing a miniature Formula 1-style car.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button href="/team" variant="primary" size="lg">
              Meet the team
            </Button>
            <Button href="/sponsors" variant="outline" size="lg">
              Sponsor RedBal
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/10 pt-5">
            {heroFacts.map((fact) => (
              <li
                key={fact}
                className="flex items-center gap-2 font-display text-xs font-bold italic uppercase tracking-wider text-white/85"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-yellow"
                />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          {/* Red offset block behind the yellow car panel */}
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -right-3 h-full w-full rounded-xl bg-red sm:-bottom-5 sm:-right-5"
          />

          <div className="relative overflow-hidden rounded-xl border-2 border-ink bg-yellow">
            <div className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-6">
              <span className="rounded-md border-2 border-ink bg-ink px-3 py-1.5 font-display text-xs font-black italic uppercase tracking-wider text-yellow">
                Season {siteConfig.season}
              </span>
              <span className="rounded-md border-2 border-ink px-3 py-1.5 font-display text-xs font-bold italic uppercase tracking-wider text-ink">
                {siteConfig.schoolInitials} · {siteConfig.location}
              </span>
            </div>
            <RaceCarArt className="mt-1 px-2 sm:px-4" />
            <div
              aria-hidden="true"
              className="checker-strip h-3 border-t-2 border-ink"
            />
          </div>

          <div className="absolute -bottom-5 -left-3 rotate-[-3deg] rounded-lg border-2 border-yellow bg-ink px-4 py-2.5 sm:-left-6">
            <p className="font-display text-sm font-black italic uppercase leading-none tracking-wide text-yellow">
              6 minds · 1 team
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
