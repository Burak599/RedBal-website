import type { Metadata } from "next";
import { ProcessCard } from "@/components/cards/ProcessCard";
import { RaceCarArt } from "@/components/sections/RaceCarArt";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { carClassFacts, carProcessSteps, carProfile } from "@/data/car";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "The Car",
  description:
    "How RedBal approaches the 2027 STEM Racing car: CAD design, CFD analysis, CNC machining, testing and race day in the Secondary — Professional class.",
  alternates: { canonical: "/car" },
};

export default function CarPage() {
  return (
    <>
      <PageHeader
        eyebrow="The car"
        title="Built for the Professional class."
        lead={`RedBal competes in the ${siteConfig.className} class of ${siteConfig.competition} (formerly ${siteConfig.competitionFormerly}), where teams have near-total design freedom. Here is how a car comes together — from the first CAD sketch to race day.`}
        sticker={
          <>
            Built
            <br />
            to race
          </>
        }
      />

      {/* Season 2027 car status */}
      <section className="bg-ink py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow={`Season ${siteConfig.season}`}
              title="The RedBal car, in progress."
            />
            <div className="mt-5 space-y-4 text-muted">
              {carProfile.name ? (
                <p>
                  <Badge tone="yellow">Car name</Badge>{" "}
                  <span className="font-display text-lg font-black italic uppercase text-white">
                    {carProfile.name}
                  </span>
                </p>
              ) : null}
              {carProfile.designGoal ? (
                <p>{carProfile.designGoal}</p>
              ) : (
                <p>
                  The team is working through the design and build of its car
                  for the {siteConfig.season} season. This page will grow with
                  the project: the car&apos;s name, design story, verified
                  technical specifications and build photos will land here as
                  the car takes shape.
                </p>
              )}
              <p>
                Follow the build on Instagram for behind-the-scenes updates
                from the workshop.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Badge tone="yellow">Secondary — Professional</Badge>
              <Badge tone="outline">Season {siteConfig.season}</Badge>
              <Badge tone="outline">Compressed-air powered</Badge>
            </div>
          </div>

          <div className="reveal">
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-3 h-full w-full rounded-xl bg-red sm:-bottom-5 sm:-right-5"
              />
              <div className="relative overflow-hidden rounded-xl border-2 border-ink bg-yellow">
                <div className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-6">
                  <span className="rounded-md border-2 border-ink bg-ink px-3 py-1.5 font-display text-xs font-black italic uppercase tracking-wider text-yellow">
                    Concept illustration
                  </span>
                  <span className="rounded-md border-2 border-ink px-3 py-1.5 font-display text-xs font-bold italic uppercase tracking-wider text-ink">
                    {siteConfig.location}
                  </span>
                </div>
                <RaceCarArt className="mt-1 px-3 sm:px-5" />
                <div aria-hidden="true" className="checker-strip h-3 border-t-2 border-ink" />
              </div>
            </div>
            <p className="mt-6 text-center text-xs font-semibold text-muted">
              Illustration: a generic STEM Racing-style concept car — not the
              final RedBal design.
            </p>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="border-y border-line bg-panel py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="The process"
            title="From first idea to finish line."
            lead="Five steps take a STEM Racing car from a blank CAD file to the track. In the Professional class, the team owns every one of them."
          />

          <div className="reveal mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {carProcessSteps.map((step) => (
              <ProcessCard key={step.number} step={step} />
            ))}
          </div>
        </Container>
      </section>

      {/* Class rules — yellow band */}
      <section className="speed-texture surface-light border-b-2 border-ink bg-yellow py-16 text-ink sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="The rulebook"
            tone="light"
            title="How the Professional class works."
            lead="The most advanced Secondary class in STEM Racing comes with real design freedom — and a full engineering project to match."
          />

          <dl className="reveal mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {carClassFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-line bg-ink p-5"
              >
                <dt className="text-eyebrow text-yellow">{fact.label}</dt>
                <dd className="mt-2 text-lg font-semibold leading-snug text-white">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink py-16 sm:py-20">
        <Container>
          <div className="racing-grid relative overflow-hidden rounded-xl border border-line bg-panel p-8 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-10 h-52 w-40 -skew-x-[18deg] bg-red"
            />
            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-eyebrow flex items-center gap-2.5 text-yellow">
                  <span
                    aria-hidden="true"
                    className="inline-block h-3.5 w-1.5 -skew-x-[18deg] bg-red"
                  />
                  Follow the build
                </p>
                <h2 className="text-h2 mt-4 text-white">
                  See what we are working on.
                </h2>
                <p className="text-lead mt-3 max-w-xl text-muted">
                  Updates from the workshop, the CAD screen and race day go up
                  on Instagram first.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3.5 sm:flex-row lg:flex-col">
                <Button
                  href={siteConfig.instagramUrl}
                  external
                  variant="primary"
                  size="lg"
                >
                  Follow {siteConfig.instagramHandle}
                </Button>
                <Button href="/team" variant="outline" size="lg">
                  Meet the team
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
