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
        tone="sky"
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

      <section className="py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-5 lg:grid-cols-3">
          {/* Email */}
          <article className="flex h-full flex-col rounded-3xl border-2 border-ink bg-sun p-6 text-ink shadow-sticker sm:p-7">
            <p className="text-eyebrow">Email</p>
            <h2 className="font-display text-[clamp(1.25rem,1.8vw,1.6rem)] font-extrabold leading-tight tracking-tight [overflow-wrap:anywhere]">
              {siteConfig.email}
            </h2>
            <p className="mt-3 flex-1 leading-relaxed">
              For sponsorship, media or general questions. This is the best way
              to reach the team.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={mail} variant="primary">
                Send an email
              </Button>
              <CopyEmailButton />
            </div>
          </article>

          {/* Instagram */}
          <article className="flex h-full flex-col rounded-3xl border-2 border-ink bg-grape p-6 text-white shadow-sticker sm:p-7">
            <p className="text-eyebrow">Instagram</p>
            <h2 className="font-display text-[clamp(1.25rem,1.8vw,1.6rem)] font-extrabold leading-tight tracking-tight">
              {siteConfig.instagramHandle}
            </h2>
            <p className="mt-3 flex-1 leading-relaxed">
              Follow the build, team updates and race-day moments — or send us
              a direct message.
            </p>
            <div className="mt-6">
              <Button
                href={siteConfig.instagramUrl}
                external
                variant="secondary"
              >
                Open Instagram
              </Button>
            </div>
          </article>

          {/* School */}
          <article className="flex h-full flex-col rounded-3xl border-2 border-ink bg-paper p-6 shadow-sticker sm:p-7">
            <p className="text-eyebrow text-brand-strong">Find us</p>
            <h2 className="font-display text-[clamp(1.25rem,1.8vw,1.6rem)] font-extrabold leading-tight tracking-tight">
              {siteConfig.school}
            </h2>
            <p className="mt-1 text-lg font-bold text-muted">
              {siteConfig.location}
            </p>
            <p className="mt-3 flex-1 leading-relaxed text-muted">
              RedBal is a six-student team representing {siteConfig.school} in
              the {siteConfig.className} class of {siteConfig.competition}.
            </p>
            <div className="mt-6">
              <Button href="/team" variant="secondary">
                Meet the team
              </Button>
            </div>
          </article>
        </Container>
      </section>

      {/* Sponsorship band */}
      <section className="border-t-2 border-ink bg-paper py-16 sm:py-20">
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
                  Sponsorship
                </p>
                <h2 className="text-h2 mt-4 text-white">
                  Thinking about sponsoring RedBal?
                </h2>
                <p className="text-lead mt-3 max-w-xl text-white">
                  Our sponsorship packages are ready — send us an email and we
                  will share the full pack.
                </p>
              </div>
              <div className="flex flex-col gap-3.5 sm:flex-row lg:flex-col lg:items-stretch">
                <Button href={packMail} variant="accent" size="lg">
                  Request the sponsor pack
                </Button>
                <Button href="/sponsors" variant="secondary" size="lg">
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
