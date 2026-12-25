import type { Metadata } from "next";
import { TeamMemberCard } from "@/components/cards/TeamMemberCard";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import {
  mentors,
  nameMeaning,
  teamMembers,
  teamStoryParagraphs,
} from "@/data/team";

export const metadata: Metadata = {
  title: "The Team",
  description:
    "Meet RedBal — six students from Bornova Anadolu Lisesi in İzmir, competing in the Secondary — Professional class of STEM Racing for the 2027 season.",
  alternates: { canonical: "/team" },
};

const teamFacts = [
  { label: "School", value: siteConfig.school },
  { label: "Location", value: siteConfig.location },
  { label: "Class", value: siteConfig.className },
  { label: "Season", value: siteConfig.season },
  { label: "Founded", value: String(siteConfig.founded) },
  { label: "Team size", value: `${siteConfig.teamSize} students` },
];

export default function TeamPage() {
  return (
    <>
      <PageHeader
        tone="sun"
        eyebrow="The team"
        title={
          <>
            Six students. One team.{" "}
            <span className="inline-block -rotate-1 rounded-2xl border-2 border-paper/20 bg-ink px-3 py-1 text-paper">
              RedBal.
            </span>
          </>
        }
        lead={`We are RedBal — a ${siteConfig.teamSize}-student STEM Racing (formerly ${siteConfig.competitionFormerly}) team from ${siteConfig.school} in ${siteConfig.location}.`}
        sticker={
          <>
            Red
            <br />+<br />
            Bal
          </>
        }
      />

      {/* Story + team sheet */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow="Our story"
              title="Built by BAL, for the grid."
            />
            <div className="mt-6 space-y-4 text-muted">
              <p className="text-lead text-ink">{nameMeaning}</p>
              {teamStoryParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6">
              <ArrowLink href="/journey">See our journey</ArrowLink>
            </div>
          </div>

          <div className="reveal self-start overflow-hidden rounded-3xl border-2 border-ink bg-ink text-paper shadow-sticker lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3 border-b-2 border-paper/15 px-6 py-4">
              <p className="font-display text-lg font-extrabold">Team sheet</p>
              <Badge tone="sun">Season {siteConfig.season}</Badge>
            </div>
            <dl className="divide-y-2 divide-paper/10 px-6">
              {teamFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-4 py-3.5"
                >
                  <dt className="text-eyebrow shrink-0 text-sun">
                    {fact.label}
                  </dt>
                  <dd className="text-right font-bold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Roster */}
      <section className="border-y-2 border-ink bg-paper py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="The roster"
            title="Meet the six."
            lead="Every member of RedBal takes on a role in the project — from design and manufacturing to branding and enterprise."
          />

          <ul className="reveal mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <li key={member.id}>
                <TeamMemberCard member={member} />
              </li>
            ))}
          </ul>

          {mentors.length > 0 ? (
            <div className="mt-14">
              <h3 className="text-h3">Mentors</h3>
              <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {mentors.map((mentor) => (
                  <li
                    key={mentor.name}
                    className="rounded-3xl border-2 border-ink bg-cream p-5 shadow-sticker-sm"
                  >
                    <p className="font-display text-lg font-extrabold">
                      {mentor.name}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-muted">
                      {mentor.role}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-grape p-8 text-white shadow-sticker-lg sm:p-10">
            <div aria-hidden="true" className="speed-texture absolute inset-0" />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-16 h-56 w-56 rounded-full border-2 border-ink bg-sun"
            />
            <div className="relative grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <p className="text-eyebrow flex items-center gap-2.5 text-white">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-6 rounded-full bg-sun"
                  />
                  Work with RedBal
                </p>
                <h2 className="text-h2 mt-4 text-white">
                  Back six students from İzmir.
                </h2>
                <p className="text-lead mt-4 max-w-xl text-white">
                  Interested in sponsoring the team or following our 2027
                  season? We would love to hear from you.
                </p>
              </div>
              <div className="flex flex-col gap-3.5 sm:flex-row lg:flex-col lg:items-stretch">
                <Button href="/sponsors" variant="accent" size="lg">
                  Sponsor RedBal
                </Button>
                <Button href="/contact" variant="secondary" size="lg">
                  Get in touch
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
