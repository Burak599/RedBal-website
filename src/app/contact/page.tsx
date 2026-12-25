import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/data/site";
import { sponsorPackMailSubject } from "@/data/sponsors";
import { buildMailto } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with RedBal — email rebalracing@gmail.com or send a message on Instagram. A STEM Racing team from Bornova Anadolu Lisesi, İzmir.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mail = buildMailto(siteConfig.email);
  const packMail = buildMailto(siteConfig.email, sponsorPackMailSubject);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch with RedBal."
        lead="Questions about the team, the car or sponsorship? Email us or send a message on Instagram — we would be happy to hear from you."
        sticker={
          <>
            Say
            <br />
            hello
          </>
        }
      />

      <section className="bg-ink py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-5 lg:grid-cols-3">
          {/* Email — yellow card */}
          <article className="surface-light flex h-full flex-col rounded-xl border-2 border-yellow bg-yellow p-6 text-ink sm:p-7">
            <p className="text-eyebrow">Email</p>
            <h2 className="mt-2 font-display text-[clamp(1.25rem,1.8vw,1.6rem)] font-black italic uppercase leading-tight tracking-tight [overflow-wrap:anywhere]">
              {siteConfig.email}
            </h2>
            <p className="mt-3 flex-1 leading-relaxed text-ink/80">
              For sponsorship, media or general questions. This is the best way
              to reach the team.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={mail} variant="dark">
                Send an email
              </Button>
              <CopyEmailButton />
            </div>
          </article>

          {/* Instagram — red card */}
          <article className="flex h-full flex-col rounded-xl border-2 border-red bg-red p-6 text-white sm:p-7">
            <p className="text-eyebrow text-white">Instagram</p>
            <h2 className="mt-2 font-display text-[clamp(1.25rem,1.8vw,1.6rem)] font-black italic uppercase leading-tight tracking-tight">
              {siteConfig.instagramHandle}
            </h2>
            <p className="mt-3 flex-1 leading-relaxed text-white">
              Follow the build, team updates and race-day moments — or send us
              a direct message.
            </p>
            <div className="mt-6">
              <Button
                href={siteConfig.instagramUrl}
                external
                variant="primary"
              >
                Open Instagram
              </Button>
            </div>
          </article>

          {/* School — dark panel */}
          <article className="flex h-full flex-col rounded-xl border border-line bg-panel p-6 sm:p-7">
            <p className="text-eyebrow text-yellow">Find us</p>
            <h2 className="mt-2 font-display text-[clamp(1.25rem,1.8vw,1.6rem)] font-black italic uppercase leading-tight tracking-tight text-white">
              {siteConfig.school}
            </h2>
            <p className="mt-1 font-display text-lg font-bold italic uppercase text-yellow">
              {siteConfig.location}
            </p>
            <p className="mt-3 flex-1 leading-relaxed text-muted">
              RedBal is a six-student team representing {siteConfig.school} in
              the {siteConfig.className} class of {siteConfig.competition}.
            </p>
            <div className="mt-6">
              <Button href="/team" variant="outline">
                Meet the team
              </Button>
            </div>
          </article>
        </Container>
      </section>

      {/* Sponsorship band */}
      <section className="border-t border-line bg-ink py-16 sm:py-20">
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
                  Sponsorship
                </p>
                <h2 className="text-h2 mt-4 text-white">
                  Thinking about sponsoring RedBal?
                </h2>
                <p className="text-lead mt-3 max-w-xl text-muted">
                  Our sponsorship packages are ready — send us an email and we
                  will share the full pack.
                </p>
              </div>
              <div className="flex flex-col gap-3.5 sm:flex-row lg:flex-col lg:items-stretch">
                <Button href={packMail} variant="primary" size="lg">
                  Request the sponsor pack
                </Button>
                <Button href="/sponsors" variant="outline" size="lg">
                  Visit the sponsors page
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
