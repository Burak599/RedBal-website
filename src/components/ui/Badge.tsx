import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone = "yellow" | "red" | "outline" | "outlineDark" | "ink";

const tones: Record<BadgeTone, string> = {
  yellow: "border-yellow bg-yellow text-ink",
  red: "border-red bg-red text-white",
  outline: "border-white/30 bg-white/5 text-white",
  outlineDark: "border-ink bg-transparent text-ink",
  ink: "border-ink bg-ink text-yellow",
};

export function Badge({
  children,
  tone = "yellow",
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-display text-[0.72rem] font-bold italic uppercase leading-none tracking-[0.08em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
