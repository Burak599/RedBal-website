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

const supportTones: Record<SponsorSupportArea["accent"], string> = {
  sun: "bg-sun text-ink",
  sky: "bg-sky text-ink",
  lime: "bg-lime text-ink",
  grape: "bg-grape text-white",
  brand: "bg-brand text-white",
};

const reasons = [
  {
    number: "01",
    title: "Back hands-on STEM learning",
    text: "Your support helps six students turn classroom science and maths into a real engineering project — from CAD and CFD to a car that races.",
    tone: "bg-sun text-ink",
  },
  {
    number: "02",
    title: "Support the whole project",
    text: "Sponsorship helps cover the materials, manufacturing, travel and event costs behind RedBal's 2027 season.",
    tone: "bg-sky text-ink",
  },
  {
    number: "03",
    title: "Share the journey",
    text: "Partner with a team that cares about precision, presentation and enterprise as much as raw speed.",
    tone: "bg-lime text-ink",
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
        tone="grape"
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
          <Button href={packMail} variant="accent" size="lg">
            Request the sponsor pack
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Ask a question
          </Button>
        </div>
      </PageHeader>

      {/* Why sponsor RedBal */}
      <section className="py-16 sm:py-20 lg:py-24">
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
                className={cn(
                  "flex h-full flex-col rounded-3xl border-2 border-ink p-6 shadow-sticker-sm",
                  reason.tone,
                )}
              >
                <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-paper font-display text-base font-extrabold text-ink">
                  {reason.number}
                </span>
                <h3 className="text-h3 mt-5">{reason.title}</h3>
                <p className="mt-2 leading-relaxed">{reason.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Where support goes */}
      <section
        id="support"
        className="border-y-2 border-ink bg-paper py-16 sm:py-20 lg:py-24"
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
                className={cn(
                  "flex h-full flex-col rounded-3xl border-2 border-ink p-6 shadow-sticker-sm",
                  supportTones[area.accent],
                )}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-10 -skew-x-[24deg] rounded-full bg-paper"
                />
                <h3 className="text-h3 mt-4">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">
                  {area.description}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Packages */}
      <section
        id="packages"
        className="speed-texture border-b-2 border-ink bg-sun py-16 sm:py-20 lg:py-24"
      >
        <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
          <div className="reveal">
            <SectionHeading
              eyebrow="Sponsorship packages"
              tone="ink"
              title="Packages built to fit your support."
              lead="We have ready-made packages covering different levels of support. Request the pack to see every option, what is included and how your brand is featured."
            />
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button href={packMail} variant="primary" size="lg">
                Request the sponsor pack
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Contact the team
              </Button>
            </div>
            <p className="mt-4 text-sm font-semibold text-ink/80">
              Prefer email? Write to{" "}
              <a
                href={generalMail}
                className="break-all font-bold text-ink underline decoration-2 underline-offset-4 hover:text-brand-strong"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>

          <div className="reveal rounded-3xl border-2 border-ink bg-paper p-6 shadow-sticker sm:p-8">
            <p className="text-eyebrow text-brand-strong">What happens next</p>
            <h3 className="text-h3 mt-3">Three simple steps.</h3>
            <ol className="mt-5 space-y-4">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun font-display text-sm font-extrabold text-ink">
                    {index + 1}
                  </span>
                  <p className="pt-1.5 text-sm leading-relaxed text-muted">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Partners */}
      <section className="py-16 sm:py-20 lg:py-24">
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
                className="flex min-h-44 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-ink bg-paper p-6 text-center"
              >
                <span className="font-display text-lg font-extrabold text-ink/70">
                  Your logo here
                </span>
                <a
                  href={packMail}
                  className="mt-2 text-sm font-bold text-brand-strong underline decoration-2 underline-offset-4 hover:text-ink"
                >
                  Become a partner
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t-2 border-ink bg-paper py-16 sm:py-20 lg:py-24">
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
                className="group rounded-2xl border-2 border-ink bg-cream p-5 shadow-sticker-sm sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-extrabold text-ink [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun text-lg font-extrabold leading-none transition-transform group-open:rotate-45"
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
