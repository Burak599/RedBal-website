import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone =
  | "brand"
  | "sun"
  | "sky"
  | "lime"
  | "grape"
  | "ink"
  | "paper";

const tones: Record<BadgeTone, string> = {
  brand: "bg-brand text-white",
  sun: "bg-sun text-ink",
  sky: "bg-sky text-ink",
  lime: "bg-lime text-ink",
  grape: "bg-grape text-white",
  ink: "bg-ink text-paper",
  paper: "bg-paper text-ink",
};

export function Badge({
  children,
  tone = "sun",
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1.5 font-sans text-[0.7rem] font-bold uppercase leading-none tracking-[0.12em] shadow-[2px_2px_0_0_var(--color-ink)]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
