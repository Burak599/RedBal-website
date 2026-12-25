import type { TimelineEntry } from "@/data/journey";
import { cn } from "@/lib/utils";

const tones: Record<TimelineEntry["accent"], string> = {
  yellow: "border-yellow bg-yellow text-ink",
  red: "border-red bg-red text-white",
  white: "border-white bg-white text-ink",
};

export function TimelineItem({
  entry,
  isLast = false,
}: {
  entry: TimelineEntry;
  isLast?: boolean;
}) {
  return (
    <li className="relative flex gap-4 sm:gap-5">
      <div className="flex flex-col items-center">
        <span
          className={cn(
            "grid h-16 w-16 shrink-0 place-items-center rounded-lg border-2 border-ink font-display text-base font-black italic tracking-tight sm:h-18 sm:w-18 sm:text-lg",
            tones[entry.accent],
          )}
        >
          {entry.year}
        </span>
        {!isLast ? (
          <span
            aria-hidden="true"
            className="mt-2 w-0.5 flex-1 rounded-full bg-white/20"
          />
        ) : null}
      </div>

      <div
        className={cn(
          "flex-1 rounded-xl border border-line bg-panel p-5 text-white sm:p-6",
          !isLast && "mb-7",
        )}
      >
        <h3 className="text-h3 text-white">{entry.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{entry.description}</p>
      </div>
    </li>
  );
}
