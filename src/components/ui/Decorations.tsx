import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Racing checker band (decorative). */
export function CheckerStrip({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("checker-strip h-3 w-full border-y-2 border-ink", className)}
    />
  );
}

/** Three slanted speed bars (decorative). */
export function SpeedBars({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center gap-1.5", className)}>
      <span className="h-2.5 w-10 -skew-x-[24deg] rounded-full bg-brand" />
      <span className="h-2.5 w-16 -skew-x-[24deg] rounded-full bg-sun" />
      <span className="h-2.5 w-6 -skew-x-[24deg] rounded-full bg-sky" />
    </div>
  );
}

type StarTone = "sun" | "paper" | "lime" | "brand";

const starFill: Record<StarTone, string> = {
  sun: "var(--color-sun)",
  paper: "var(--color-paper)",
  lime: "var(--color-lime)",
  brand: "var(--color-brand)",
};

function starburstPoints(spikes: number, outer: number, inner: number): string {
  const points: string[] = [];
  for (let i = 0; i < spikes * 2; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI * i) / spikes - Math.PI / 2;
    points.push(
      `${(50 + radius * Math.cos(angle)).toFixed(2)},${(50 + radius * Math.sin(angle)).toFixed(2)}`,
    );
  }
  return points.join(" ");
}

const STAR_POINTS = starburstPoints(18, 49, 39.5);

/** Decorative starburst sticker with short label. Marked aria-hidden — never the only source of info. */
export function Starburst({
  children,
  tone = "sun",
  className,
}: {
  children: ReactNode;
  tone?: StarTone;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative inline-grid place-items-center select-none", className)}
    >
      <svg
        viewBox="0 0 100 100"
        className="col-start-1 row-start-1 h-full w-full drop-shadow-[3px_3px_0_var(--color-ink)]"
      >
        <polygon
          points={STAR_POINTS}
          fill={starFill[tone]}
          stroke="var(--color-ink)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          "col-start-1 row-start-1 max-w-[72%] text-center font-display text-[0.68rem] font-extrabold uppercase leading-[1.05] tracking-tight",
          tone === "brand" ? "text-white" : "text-ink",
        )}
      >
        {children}
      </span>
    </div>
  );
}
