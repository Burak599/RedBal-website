import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import {
  sponsorFaqs,
  sponsorMailSubject,
  sponsorPackMailSubject,
  sponsorSupportAreas,
  type SponsorSupportArea,
} from "@/data/sponsors";
import { buildMailto, cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    "Sponsor RedBal — a six-student STEM Racing team from Bornova Anadolu Lisesi in İzmir. Request our sponsorship packages and support the team's 2027 season.",
  alternates: { canonical: "/sponsors" },
};

const supportBars: Record<SponsorSupportArea["accent"], string> = {
  yellow: "bg-yellow",
  red: "bg-red",
  white: "bg-white",
};

const reasons = [
  {
    number: "01",
    title: "Back hands-on STEM learning",
    text: "Your support helps six students turn classroom science and maths into a real engineering project — from CAD and CFD to a car that races.",
  },
  {
    number: "02",
    title: "Support the whole project",
    text: "Sponsorship helps cover the materials, manufacturing, travel and event costs behind RedBal's 2027 season.",
  },
  {
    number: "03",
    title: "Share the journey",
    text: "Partner with a team that cares about precision, presentation and enterprise as much as raw speed.",
  },
];

const nextSteps = [
  "Email us with the subject “Sponsor pack request — RedBal”.",
  "We send you the full sponsorship packages and what each one includes.",
  "Choose the package that fits and we arrange the details together.",
];

export default function SponsorsPage() {
  const packMail = buildMailto(siteConfig.email, sponsorPackMailSubject);
  const generalMail = buildMailto(siteConfig.email, sponsorMailSubject);

  return (
    <>
      <PageHeader
        eyebrow="Sponsorship"
        title="Back the team. Share the ride."
        lead={`Our sponsorship packages are ready. Partner with RedBal — a six-student ${siteConfig.competition} (formerly ${siteConfig.competitionFormerly}) team from ${siteConfig.school} in ${siteConfig.location} — and help us get to the grid in the ${siteConfig.season} season.`}
        sticker={
          <>
            Sponsor
            <br />
            RedBal
          </>
        }
      >
        <div className="flex flex-wrap gap-3.5">
          <Button href={packMail} variant="primary" size="lg">
            Request the sponsor pack
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Ask a question
          </Button>
        </div>
      </PageHeader>

      {/* Why sponsor RedBal */}
      <section className="bg-ink py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why sponsor RedBal?"
            title="Six students. Real skills. A season to remember."
            lead="RedBal brings together engineering, design and enterprise at Bornova Anadolu Lisesi. Sponsorship turns that ambition into a car on the grid."
          />

          <div className="reveal mt-10 grid gap-5 md:grid-cols-3">
            {reasons.map((reason) => (
              <article
                key={reason.number}
                className="flex h-full flex-col rounded-xl border border-line bg-panel p-6 transition-colors duration-150 hover:border-yellow"
              >
                <span className="font-display text-5xl font-black italic leading-none text-yellow">
                  {reason.number}
                </span>
                <h3 className="text-h3 mt-5 text-white">{reason.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">
                  {reason.text}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Where support goes */}
      <section
        id="support"
        className="border-y border-line bg-panel py-16 sm:py-20 lg:py-24"
      >
        <Container>
          <SectionHeading
            eyebrow="Where your support goes"
            title="Every contribution moves the car forward."
            lead="Sponsorship supports the practical side of a STEM Racing season — the kit, the build and the journey to competition."
          />

          <ul className="reveal mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sponsorSupportAreas.map((area) => (
              <li
                key={area.title}
                className="flex h-full flex-col rounded-xl border border-line bg-ink p-6"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2.5 w-12 -skew-x-[18deg]",
                    supportBars[area.accent],
                  )}
                />
                <h3 className="text-h3 mt-5 text-white">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {area.description}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Packages — yellow band */}
      <section
        id="packages"
        className="speed-texture surface-light border-b-2 border-ink bg-yellow py-16 text-ink sm:py-20 lg:py-24"
      >
        <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow="Sponsorship packages"
              tone="light"
              title="Packages built to fit your support."
              lead="We have ready-made packages covering different levels of support. Request the pack to see every option, what is included and how your brand is featured."
            />
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button href={packMail} variant="dark" size="lg">
                Request the sponsor pack
              </Button>
              <Button href="/contact" variant="outlineDark" size="lg">
                Contact the team
              </Button>
            </div>
            <p className="mt-4 text-sm font-semibold text-ink/80">
              Prefer email? Write to{" "}
              <a
                href={generalMail}
                className="break-all font-bold text-ink underline decoration-2 underline-offset-4 hover:text-red-deep"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>

          <div className="reveal rounded-xl border border-line bg-ink p-6 text-white shadow-[6px_6px_0_0_var(--color-red)] sm:p-8">
            <p className="text-eyebrow text-yellow">What happens next</p>
            <h3 className="text-h3 mt-3 text-white">Three simple steps.</h3>
            <ol className="mt-5 space-y-4">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-yellow font-display text-base font-black italic text-ink">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-muted">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Partners */}
      <section className="bg-ink py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our 2027 partners"
            title="Room for your logo."
            lead="This wall is ready for the organisations that back RedBal for the 2027 season. Could your brand be the first name on it?"
          />

          <ul className="reveal mt-10 grid gap-5 sm:grid-cols-3">
            {[0, 1, 2].map((slot) => (
              <li
                key={slot}
                className="flex min-h-44 flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/20 bg-panel p-6 text-center"
              >
                <span className="font-display text-lg font-black italic uppercase text-white/75">
                  Your logo here
                </span>
                <a
                  href={packMail}
                  className="mt-2 text-sm font-bold text-yellow underline decoration-2 underline-offset-4 transition-colors hover:text-white"
                >
                  Become a partner
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-panel py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow="Sponsor FAQs"
              title="Good to know."
              lead="A few quick answers before you get in touch."
            />
            <div className="mt-6">
              <ArrowLink href="/contact">Contact the team</ArrowLink>
            </div>
          </div>

          <div className="reveal space-y-4">
            {sponsorFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-line bg-panel-2 p-5 sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold italic uppercase text-white [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-yellow text-lg font-black leading-none text-ink transition-transform [[open]_&]:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
