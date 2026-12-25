import type { CarProcessStep } from "@/data/car";
import { cn } from "@/lib/utils";

const accents: Record<
  CarProcessStep["accent"],
  { num: string; chip: string }
> = {
  yellow: { num: "text-yellow", chip: "bg-yellow text-ink" },
  red: { num: "text-red-bright", chip: "bg-red text-white" },
  white: { num: "text-white", chip: "bg-white text-ink" },
};

export function ProcessCard({ step }: { step: CarProcessStep }) {
  const a = accents[step.accent];

  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-panel p-5 transition-colors duration-150 hover:border-yellow sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            "font-display text-4xl font-black italic leading-none",
            a.num,
          )}
        >
          {step.number}
        </span>
        <span
          className={cn(
            "text-eyebrow rounded px-2 py-1.5 leading-none",
            a.chip,
          )}
        >
          {step.kicker}
        </span>
      </div>
      <h3 className="text-h3 mt-5 text-white">{step.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {step.description}
      </p>
    </article>
  );
}
