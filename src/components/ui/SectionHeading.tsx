import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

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
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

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
            dark ? "text-sun" : "text-brand-strong",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "inline-block h-1.5 w-6 rounded-full",
              dark ? "bg-sun" : "bg-brand",
            )}
          />
          {eyebrow}
        </p>
      ) : null}
      <h2 className={cn("text-h2", dark ? "text-paper" : "text-ink")}>
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "text-lead mt-5 max-w-[62ch]",
            align === "center" && "mx-auto",
            dark ? "text-paper/85" : "text-muted",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
