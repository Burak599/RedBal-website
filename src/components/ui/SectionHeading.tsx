import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type HeadingTone = "light" | "ink" | "dark";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: HeadingTone;
  className?: string;
}) {
  const eyebrowTone =
    tone === "dark"
      ? "text-sun"
      : tone === "ink"
        ? "text-ink"
        : "text-brand-strong";
  const barTone =
    tone === "dark" ? "bg-sun" : tone === "ink" ? "bg-ink" : "bg-brand";
  const titleTone = tone === "dark" ? "text-paper" : "text-ink";
  const leadTone =
    tone === "dark"
      ? "text-paper/85"
      : tone === "ink"
        ? "text-ink/80"
        : "text-muted";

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
            eyebrowTone,
          )}
        >
          <span
            aria-hidden="true"
            className={cn("inline-block h-1.5 w-6 rounded-full", barTone)}
          />
          {eyebrow}
        </p>
      ) : null}
      <h2 className={cn("text-h2", titleTone)}>{title}</h2>
      {lead ? (
        <p
          className={cn(
            "text-lead mt-5 max-w-[62ch]",
            align === "center" && "mx-auto",
            leadTone,
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
