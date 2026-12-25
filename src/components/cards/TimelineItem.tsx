import type { TimelineEntry } from "@/data/journey";
import { cn } from "@/lib/utils";

const tones: Record<TimelineEntry["accent"], string> = {
  sky: "bg-sky text-ink",
  sun: "bg-sun text-ink",
  lime: "bg-lime text-ink",
  grape: "bg-grape text-white",
  brand: "bg-brand text-white",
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
            "grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-ink font-display text-base font-extrabold shadow-sticker-sm sm:h-16 sm:w-16 sm:text-lg",
            tones[entry.accent],
          )}
        >
          {entry.year}
        </span>
        {!isLast ? (
          <span
            aria-hidden="true"
            className="mt-2 w-0.5 flex-1 rounded-full bg-ink/25"
          />
        ) : null}
      </div>

      <div
        className={cn(
          "flex-1 rounded-3xl border-2 border-ink bg-paper p-5 text-ink shadow-sticker-sm sm:p-6",
          !isLast && "mb-7",
        )}
      >
        <h3 className="text-h3">{entry.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{entry.description}</p>
      </div>
    </li>
  );
}
