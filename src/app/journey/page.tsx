import type { Metadata } from "next";
import { TimelineItem } from "@/components/cards/TimelineItem";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pathwaySteps, timelineEntries } from "@/data/journey";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "RedBal's STEM Racing journey: how the team formed at Bornova Anadolu Lisesi in İzmir, what the Secondary — Professional class involves, and the pathway to the 2027 season.",
  alternates: { canonical: "/journey" },
};

const stemJourneyFacts = [
  {
    value: "1999",
    label: "First launched as F1 in Schools",
    tone: "border-yellow bg-yellow text-ink",
    labelTone: "text-ink",
  },
  {
    value: "3–6",
    label: "Students on every team",
    tone: "border-red bg-red text-yellow",
    labelTone: "text-white",
  },
  {
    value: "CAD · CFD · CNC",
    label: "Tools students work with",
    tone: "border-line bg-ink text-yellow",
    labelTone: "text-muted",
  },
  {
    value: "3 levels",
    label: "Regional → National → World",
    tone: "border-white bg-white text-ink",
    labelTone: "text-ink",
  },
];

export default function JourneyPage() {
  return (
    <>
      <PageHeader
        eyebrow="The journey"
        title="From first spark to the starting grid."
        lead={`${siteConfig.competition} (formerly ${siteConfig.competitionFormerly}) turns students into engineers, designers and project managers. This is how our own journey began — and where we are heading in ${siteConfig.season}.`}
        sticker={
          <>
            Est.
            <br />
            {siteConfig.founded}
          </>
        }
      />

      {/* Story timeline */}
      <section className="bg-ink py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow="Our story"
              title="The story so far."
              lead="From a competition that was not yet in Türkiye to a six-student team preparing for the 2027 season."
            />
            <p className="mt-4 text-muted">
              Season {siteConfig.season} is our focus now: building the car,
              the portfolios and the team. Competition dates and results will
              be added here once they are confirmed.
            </p>
            <div className="mt-6">
              <ArrowLink href="/team">Meet the team</ArrowLink>
            </div>
          </div>

          <ol className="reveal">
            {timelineEntries.map((entry, index) => (
              <TimelineItem
                key={entry.year}
                entry={entry}
                isLast={index === timelineEntries.length - 1}
              />
            ))}
          </ol>
        </Container>
      </section>

      {/* What is STEM Racing */}
      <section className="border-y border-line bg-panel py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow="The competition"
              title="What is STEM Racing?"
              lead="STEM Racing (formerly F1 in Schools) is a global, not-for-profit STEM competition supported by Formula 1."
            />
            <div className="mt-5 space-y-4 text-muted">
              <p>
                Teams of three to six students design, engineer, brand and race
                a miniature compressed-air-powered Formula 1-style car. The
                project stretches far beyond the car itself: teams also produce
                a Design &amp; Engineering portfolio, an Enterprise portfolio
                and a verbal presentation for the judges.
              </p>
              <p>
                Launched in 1999 as F1 in Schools, the programme has grown into
                a global competition that brings students together at regional
                and national events on the way to the Aramco STEM Racing World
                Finals.
              </p>
            </div>
            <p className="mt-6 text-sm text-muted">
              Competition facts are checked against{" "}
              <a
                href="https://www.stemracing.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-yellow underline decoration-2 underline-offset-4 hover:text-white"
              >
                stemracing.com
              </a>
              .
            </p>
          </div>

          <ul className="reveal grid gap-4 sm:grid-cols-2">
            {stemJourneyFacts.map((fact) => (
              <li
                key={fact.label}
                className={cn(
                  "rounded-xl border-2 p-5",
                  fact.tone,
                )}
              >
                <p className="font-display text-[clamp(1.7rem,2.6vw,2.3rem)] font-black italic uppercase leading-none tracking-tight">
                  {fact.value}
                </p>
                <p className={cn("text-eyebrow mt-3", fact.labelTone)}>
                  {fact.label}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Pathway — yellow band */}
      <section className="speed-texture surface-light border-b-2 border-ink bg-yellow py-16 text-ink sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="The pathway"
            tone="light"
            title="Three levels. One goal."
            lead="Secondary — Professional teams can compete at every level of STEM Racing. Each step raises the bar for the car, the portfolios and the presentation."
          />

          <ol className="reveal mt-10 grid gap-5 md:grid-cols-3">
            {pathwaySteps.map((step) => (
              <li
                key={step.number}
                className="flex h-full flex-col rounded-xl border border-line bg-ink p-6"
              >
                <span className="font-display text-4xl font-black italic leading-none text-yellow">
                  {step.number}
                </span>
                <h3 className="text-h3 mt-4 text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-sm font-semibold text-ink/80">
            Competition formats and dates are set by STEM Racing each season.
          </p>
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
                  Be part of it
                </p>
                <h2 className="text-h2 mt-4 text-white">
                  Join us on the road to {siteConfig.season}.
                </h2>
                <p className="text-lead mt-3 max-w-xl text-muted">
                  Sponsor the team, follow the build on Instagram or send us a
                  message.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3.5 sm:flex-row lg:flex-col">
                <Button href="/sponsors" variant="primary" size="lg">
                  Sponsor RedBal
                </Button>
                <Button
                  href={siteConfig.instagramUrl}
                  external
                  variant="outline"
                  size="lg"
                >
                  Follow on Instagram
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
