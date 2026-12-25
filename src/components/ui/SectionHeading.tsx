import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type HeadingTone = "dark" | "light" | "red";

const tones: Record<
  HeadingTone,
  { eyebrow: string; bar: string; title: string; lead: string }
> = {
  dark: {
    eyebrow: "text-yellow",
    bar: "bg-red",
    title: "text-white",
    lead: "text-muted",
  },
  light: {
    eyebrow: "text-ink",
    bar: "bg-red",
    title: "text-ink",
    lead: "text-ink/80",
  },
  red: {
    eyebrow: "text-white",
    bar: "bg-yellow",
    title: "text-white",
    lead: "text-white",
  },
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: HeadingTone;
  className?: string;
}) {
  const t = tones[tone];

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "text-eyebrow mb-4 flex items-center gap-2.5",
            align === "center" && "justify-center",
            t.eyebrow,
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "inline-block h-3.5 w-1.5 -skew-x-[18deg]",
              t.bar,
            )}
          />
          {eyebrow}
        </p>
      ) : null}
      <h2 className={cn("text-h2", t.title)}>{title}</h2>
      {lead ? (
        <p
          className={cn(
            "text-lead mt-5 max-w-[62ch]",
            align === "center" && "mx-auto",
            t.lead,
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
