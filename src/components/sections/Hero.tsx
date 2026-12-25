import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CheckerStrip, Starburst } from "@/components/ui/Decorations";
import { siteConfig } from "@/data/site";
import { RaceCarArt } from "./RaceCarArt";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 hidden h-64 w-64 rotate-12 rounded-[3rem] bg-sun/50 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-6 hidden h-72 w-72 -rotate-12 rounded-full bg-sky/45 sm:block"
      />

      <Container className="relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge tone="sun">Season {siteConfig.season}</Badge>
            <Badge tone="paper">{siteConfig.school}</Badge>
          </div>

          <h1 className="text-display-xl mt-6">
            Fast by design.
            <br />
            <span className="text-brand">Red</span> by name.
          </h1>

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
            <Button href="/sponsors" variant="secondary" size="lg">
              Sponsor RedBal
            </Button>
          </div>

          <p className="mt-6 text-sm font-semibold text-muted">
            {siteConfig.className} class · Founded {siteConfig.founded} ·{" "}
            {siteConfig.teamSize} students
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-sun shadow-sticker-lg">
            <div aria-hidden="true" className="speed-texture absolute inset-0" />
            <div className="relative flex items-center justify-between gap-3 px-5 pt-5 sm:px-7 sm:pt-7">
              <Badge tone="ink">Season {siteConfig.season}</Badge>
              <Badge tone="paper">{siteConfig.location}</Badge>
            </div>
            <RaceCarArt className="relative mt-1 px-2 sm:px-4" />
            <CheckerStrip />
          </div>

          <Starburst
            tone="brand"
            className="absolute -left-4 -top-6 h-24 w-24 -rotate-12 sm:-left-6 sm:h-28 sm:w-28"
          >
            <>
              6 minds
              <br />
              1 team
            </>
          </Starburst>

          <div className="absolute -bottom-5 right-2 hidden rotate-[-2deg] rounded-2xl border-2 border-ink bg-paper px-4 py-3 shadow-sticker sm:block">
            <p className="text-eyebrow text-brand-strong">Class</p>
            <p className="mt-1 font-display text-sm font-extrabold">
              {siteConfig.className}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
