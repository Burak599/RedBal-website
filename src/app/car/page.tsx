import type { Metadata } from "next";
import { ProcessCard } from "@/components/cards/ProcessCard";
import { RaceCarArt } from "@/components/sections/RaceCarArt";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CheckerStrip } from "@/components/ui/Decorations";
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
        tone="sky"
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
      <section className="py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow={`Season ${siteConfig.season}`}
              title="The RedBal car, in progress."
            />
            <div className="mt-5 space-y-4 text-muted">
              {carProfile.name ? (
                <p>
                  <Badge tone="sun">Car name</Badge>{" "}
                  <span className="font-display text-lg font-extrabold text-ink">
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
              <Badge tone="sun">Secondary — Professional</Badge>
              <Badge tone="paper">Season {siteConfig.season}</Badge>
              <Badge tone="paper">Compressed-air powered</Badge>
            </div>
          </div>

          <div className="reveal">
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-sun shadow-sticker-lg">
              <div
                aria-hidden="true"
                className="speed-texture absolute inset-0"
              />
              <div className="relative flex items-center justify-between gap-3 px-5 pt-5 sm:px-7 sm:pt-6">
                <Badge tone="ink">Concept illustration</Badge>
                <Badge tone="paper">{siteConfig.location}</Badge>
              </div>
              <RaceCarArt className="relative mt-1 px-3 sm:px-5" />
              <CheckerStrip />
            </div>
            <p className="mt-3 text-center text-xs font-semibold text-muted">
              Illustration: a generic STEM Racing-style concept car — not the
              final RedBal design.
            </p>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="border-y-2 border-ink bg-paper py-16 sm:py-20 lg:py-24">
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

      {/* Class rules */}
      <section className="speed-texture border-b-2 border-ink bg-sun py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="The rulebook"
            tone="ink"
            title="How the Professional class works."
            lead="The most advanced Secondary class in STEM Racing comes with real design freedom — and a full engineering project to match."
          />

          <dl className="reveal mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {carClassFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-3xl border-2 border-ink bg-paper p-5 shadow-sticker-sm"
              >
                <dt className="text-eyebrow text-ink/70">{fact.label}</dt>
                <dd className="mt-2 font-display text-lg font-extrabold leading-snug text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-7 rounded-[2rem] border-2 border-ink bg-paper p-8 shadow-sticker sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-eyebrow flex items-center gap-2.5 text-brand-strong">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-6 rounded-full bg-brand"
                />
                Follow the build
              </p>
              <h2 className="text-h2 mt-4">See what we are working on.</h2>
              <p className="text-lead mt-3 max-w-xl text-muted">
                Updates from the workshop, the CAD screen and race day go up on
                Instagram first.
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
              <Button href="/team" variant="secondary" size="lg">
                Meet the team
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
