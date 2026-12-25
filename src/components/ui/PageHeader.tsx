import type { ReactNode } from "react";
import { siteConfig } from "@/data/site";
import { Container } from "./Container";
import { CheckerStrip } from "./Decorations";

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
  sticker,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  sticker?: ReactNode;
}) {
  return (
    <section className="racing-grid relative overflow-hidden border-b border-white/10 bg-ink text-white">
      {/* Red and yellow speed slashes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-0 h-[140%] w-40 -skew-x-[18deg] bg-red sm:right-16 sm:w-52 lg:right-36 lg:w-64"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-14 top-0 hidden h-[140%] w-7 -skew-x-[18deg] bg-yellow sm:block sm:right-64 lg:right-[22rem]"
      />

      <Container className="relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="relative z-10 max-w-3xl">
          <p className="text-eyebrow flex items-center gap-2.5 text-yellow">
            <span
              aria-hidden="true"
              className="inline-block h-3.5 w-1.5 -skew-x-[18deg] bg-red"
            />
            {eyebrow}
          </p>
          <h1 className="text-display-lg mt-4 text-white">{title}</h1>
          {lead ? (
            <p className="text-lead mt-5 max-w-2xl text-muted">{lead}</p>
          ) : null}
          {children ? <div className="mt-7">{children}</div> : null}
        </div>

        <div
          aria-hidden="true"
          className="absolute right-24 top-1/2 hidden -translate-y-1/2 rotate-[-4deg] md:block lg:right-40"
        >
          <span className="inline-block rounded-md border-2 border-ink bg-yellow px-5 py-3 text-center font-display text-2xl font-black italic uppercase leading-none tracking-tight text-ink">
            {sticker ?? (
              <>
                Season
                <br />
                {siteConfig.season}
              </>
            )}
          </span>
        </div>
      </Container>
      <CheckerStrip />
    </section>
  );
}
