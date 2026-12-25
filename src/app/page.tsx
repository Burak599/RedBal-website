import type { Metadata } from "next";
import { ProcessCard } from "@/components/cards/ProcessCard";
import { TeamMemberCard } from "@/components/cards/TeamMemberCard";
import { TimelineItem } from "@/components/cards/TimelineItem";
import { Hero } from "@/components/sections/Hero";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";
import { Ticker } from "@/components/ui/Ticker";
import { carProcessSteps } from "@/data/car";
import { timelineEntries } from "@/data/journey";
import { siteConfig } from "@/data/site";
import { sponsorPackMailSubject } from "@/data/sponsors";
import { teamMembers } from "@/data/team";
import { buildMailto, cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "RedBal — STEM Racing Team from İzmir" },
  description: siteConfig.shortDescription,
  alternates: { canonical: "/" },
};

const stemFacts = [
  {
    title: "Teams of 3–6 students",
    text: "Like RedBal: six students, each taking on a role in the project.",
  },
  {
    title: "Industry-standard tools",
    text: "CAD, CFD and CNC manufacturing bring the engineering to life.",
  },
  {
    title: "Miniature racing cars",
    text: "Compressed-air-powered, Formula 1-style cars designed, built and raced by students.",
  },
  {
    title: "A pathway to the world stage",
    text: "Teams progress from Regional Finals to National Finals and the World Finals.",
  },
];

const stemFactTones = [
  "bg-sun text-ink",
  "bg-sky text-ink",
  "bg-lime text-ink",
  "bg-grape text-white",
];

export default function HomePage() {
  const sponsorMail = buildMailto(siteConfig.email, sponsorPackMailSubject);

  return (
    <>
      <Hero />

      <Ticker items={["Design", "Analyse", "Manufacture", "Test", "Race"]} />

      {/* What is STEM Racing? */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow="The competition"
              title="What is STEM Racing?"
              lead="STEM Racing (formerly F1 in Schools) is a global STEM competition where students design, engineer, brand and race miniature Formula 1-style cars."
            />
            <div className="mt-5 space-y-4 text-muted">
              <p>
                Supported by Formula 1, the programme challenges teams of three
                to six students to run a real engineering project — from the
                first CAD sketch and virtual wind-tunnel tests to a car that
                races in little more than a second.
              </p>
              <p>
                Along the way, students build skills that go far beyond the
                track: teamwork, project management, branding, enterprise and
                presenting their work to judges and industry experts.
              </p>
            </div>
            <div className="mt-6">
              <ArrowLink href="/journey">
                Explore the STEM Racing journey
              </ArrowLink>
            </div>
          </div>

          <div className="reveal overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-sticker">
            <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-ink px-5 py-4 sm:px-6">
              <p className="font-display text-lg font-extrabold text-paper">
                STEM Racing at a glance
              </p>
              <Badge tone="sun">Global</Badge>
            </div>
            <ul className="divide-y-2 divide-ink/10">
              {stemFacts.map((fact, index) => (
                <li
                  key={fact.title}
                  className="flex gap-4 px-5 py-4 sm:px-6"
                >
                  <span
                    className={cn(
                      "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border-2 border-ink font-display text-sm font-extrabold",
                      stemFactTones[index],
                    )}
                  >
                    {`0${index + 1}`}
                  </span>
                  <div>
                    <p className="font-bold">{fact.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">
                      {fact.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Verified facts strip */}
      <section className="border-y-2 border-ink bg-paper py-10 sm:py-12">
        <Container className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            value={String(siteConfig.teamSize)}
            label="Students"
            tone="sun"
          />
          <StatCard
            value={String(siteConfig.founded)}
            label="Founded"
            tone="sky"
          />
          <StatCard
            value={siteConfig.season}
            label="Season"
            tone="lime"
          />
          <StatCard
            value={siteConfig.schoolInitials}
            label={siteConfig.school}
            tone="ink"
          />
        </Container>
      </section>

      {/* Meet RedBal */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow="The team"
              title="Six students. One shared pit wall."
              lead={`We are RedBal — six students from ${siteConfig.school} in ${siteConfig.location}, competing in the ${siteConfig.className} class.`}
            />
            <p className="mt-4 text-muted">
              Our name says where we come from:{" "}
              <strong className="font-bold text-ink">Red</strong> +{" "}
              <strong className="font-bold text-ink">BAL</strong>, the initials
              of {siteConfig.school}. After a long selection process, we came
              together to build the strongest team our school could field.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button href="/team" variant="secondary">
                Meet the team
              </Button>
              <ArrowLink href="/journey">Read our story</ArrowLink>
            </div>
          </div>

          <ul className="reveal grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {teamMembers.map((member) => (
              <li key={member.id}>
                <TeamMemberCard member={member} compact />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Inside the car */}
      <section className="surface-ink border-y-2 border-ink bg-ink py-16 text-paper sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Inside the car"
            tone="dark"
            title="From CAD screen to finish line."
            lead="Every STEM Racing car goes on the same journey. In the Professional class, teams own the whole process — design, analysis, manufacturing, testing and race day."
          />

          <div className="reveal mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {carProcessSteps.map((step) => (
              <ProcessCard key={step.number} step={step} />
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/car" variant="accent" size="lg">
              Explore the car
            </Button>
            <p className="text-sm text-paper/75">
              Season {siteConfig.season} build · full car profile on the way
            </p>
          </div>
        </Container>
      </section>

      {/* Journey preview */}
      <section className="speed-texture border-b-2 border-ink bg-sun py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow="The road ahead"
              tone="ink"
              title="From a school presentation to the grid."
              lead="RedBal was built from scratch in 2026. Here is how the journey to the 2027 season took shape."
            />
            <div className="mt-6">
              <ArrowLink href="/journey" tone="ink">
                See the full journey
              </ArrowLink>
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

      {/* Sponsorship CTA */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-grape p-8 text-white shadow-sticker-lg sm:p-10 lg:p-12">
            <div aria-hidden="true" className="speed-texture absolute inset-0" />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full border-2 border-ink bg-brand"
            />
            <div
              aria-hidden="true"
              className="absolute right-6 top-6 hidden h-14 w-14 rotate-12 rounded-2xl border-2 border-ink bg-sun sm:block"
            />

            <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <p className="text-eyebrow flex items-center gap-2.5 text-white">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-6 rounded-full bg-sun"
                  />
                  Sponsorship
                </p>
                <h2 className="text-h2 mt-4 text-white">
                  Help six students reach the grid.
                </h2>
                <p className="text-lead mt-4 max-w-xl text-white">
                  Our sponsorship packages are ready. Partner with RedBal to
                  back hands-on engineering, design and enterprise at{" "}
                  {siteConfig.school}.
                </p>
              </div>

              <div className="flex flex-col gap-3.5 sm:flex-row lg:flex-col lg:items-stretch">
                <Button href={sponsorMail} variant="accent" size="lg">
                  Request the sponsor pack
                </Button>
                <Button href="/sponsors" variant="secondary" size="lg">
                  Sponsorship details
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
