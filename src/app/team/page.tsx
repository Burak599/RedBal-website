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
        eyebrow="The team"
        title={
          <>
            Six students. One team.{" "}
            <span className="text-yellow">RedBal.</span>
          </>
        }
        lead={`We are RedBal — a ${siteConfig.teamSize}-student ${siteConfig.competition} (formerly ${siteConfig.competitionFormerly}) team from ${siteConfig.school} in ${siteConfig.location}.`}
        sticker={
          <>
            Red
            <br />+<br />
            Bal
          </>
        }
      />

      {/* Story + team sheet */}
      <section className="bg-ink py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow="Our story"
              title="Built by BAL, for the grid."
            />
            <div className="mt-6 space-y-4 text-muted">
              <p className="border-l-4 border-yellow pl-4 text-lead font-semibold text-white">
                {nameMeaning}
              </p>
              {teamStoryParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6">
              <ArrowLink href="/journey">See our journey</ArrowLink>
            </div>
          </div>

          <div className="reveal self-start overflow-hidden rounded-xl border border-line bg-panel lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3 border-b border-line bg-panel-2 px-6 py-4">
              <p className="font-display text-lg font-black italic uppercase tracking-tight text-white">
                Team sheet
              </p>
              <Badge tone="yellow">Season {siteConfig.season}</Badge>
            </div>
            <dl className="divide-y divide-line px-6">
              {teamFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-4 py-3.5"
                >
                  <dt className="text-eyebrow shrink-0 text-yellow">
                    {fact.label}
                  </dt>
                  <dd className="text-right font-semibold text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Roster */}
      <section className="border-y border-line bg-panel py-16 sm:py-20 lg:py-24">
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
              <h3 className="text-h3 text-white">Mentors</h3>
              <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {mentors.map((mentor) => (
                  <li
                    key={mentor.name}
                    className="rounded-xl border border-line bg-ink p-5"
                  >
                    <p className="font-display text-lg font-black italic uppercase text-white">
                      {mentor.name}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-yellow">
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
      <section className="bg-ink py-16 sm:py-20">
        <Container>
          <div className="racing-grid relative overflow-hidden rounded-xl border border-line bg-panel p-8 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-10 h-52 w-40 -skew-x-[18deg] bg-red"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 right-24 h-52 w-5 -skew-x-[18deg] bg-yellow"
            />
            <div className="relative grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <p className="text-eyebrow flex items-center gap-2.5 text-yellow">
                  <span
                    aria-hidden="true"
                    className="inline-block h-3.5 w-1.5 -skew-x-[18deg] bg-red"
                  />
                  Work with RedBal
                </p>
                <h2 className="text-h2 mt-4 text-white">
                  Back six students from İzmir.
                </h2>
                <p className="text-lead mt-4 max-w-xl text-muted">
                  Interested in sponsoring the team or following our 2027
                  season? We would love to hear from you.
                </p>
              </div>
              <div className="flex flex-col gap-3.5 sm:flex-row lg:flex-col lg:items-stretch">
                <Button href="/sponsors" variant="primary" size="lg">
                  Sponsor RedBal
                </Button>
                <Button href="/contact" variant="outline" size="lg">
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
