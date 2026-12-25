import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { CheckerStrip, Starburst } from "@/components/ui/Decorations";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type HeaderTone = "cream" | "sun" | "sky" | "grape";

const tones: Record<
  HeaderTone,
  {
    section: string;
    badge: BadgeTone;
    title: string;
    lead: string;
    star: "sun" | "paper" | "lime" | "brand";
  }
> = {
  cream: {
    section: "bg-cream",
    badge: "sun",
    title: "text-ink",
    lead: "text-muted",
    star: "sun",
  },
  sun: {
    section: "bg-sun",
    badge: "ink",
    title: "text-ink",
    lead: "text-ink/85",
    star: "paper",
  },
  sky: {
    section: "bg-sky",
    badge: "ink",
    title: "text-ink",
    lead: "text-ink/85",
    star: "sun",
  },
  grape: {
    section: "bg-grape",
    badge: "sun",
    title: "text-white",
    lead: "text-white",
    star: "sun",
  },
};

export function PageHeader({
  eyebrow,
  title,
  lead,
  tone = "cream",
  children,
  sticker,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: HeaderTone;
  children?: ReactNode;
  sticker?: ReactNode;
}) {
  const t = tones[tone];
  const bright = tone === "sun" || tone === "sky" || tone === "grape";

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b-2 border-ink",
        t.section,
        bright && "speed-texture",
      )}
    >
      <Container className="relative py-14 sm:py-20">
        <div className="relative z-10 max-w-3xl">
          <Badge tone={t.badge}>{eyebrow}</Badge>
          <h1 className={cn("text-display-lg mt-5", t.title)}>{title}</h1>
          {lead ? (
            <p className={cn("text-lead mt-5 max-w-2xl", t.lead)}>{lead}</p>
          ) : null}
          {children ? <div className="mt-7">{children}</div> : null}
        </div>

        <Starburst
          tone={t.star}
          className="absolute -bottom-8 right-0 hidden h-36 w-36 rotate-12 md:block lg:right-6 lg:h-44 lg:w-44"
        >
          {sticker ?? (
            <>
              Season
              <br />
              {siteConfig.season}
            </>
          )}
        </Starburst>
      </Container>
      <CheckerStrip />
    </section>
  );
}
