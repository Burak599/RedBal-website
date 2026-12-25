import type { CarProcessStep } from "@/data/car";
import { cn } from "@/lib/utils";

const tones: Record<CarProcessStep["accent"], string> = {
  sun: "bg-sun text-ink",
  sky: "bg-sky text-ink",
  lime: "bg-lime text-ink",
  grape: "bg-grape text-white",
  brand: "bg-brand text-white",
};

export function ProcessCard({ step }: { step: CarProcessStep }) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-3xl border-2 border-ink p-5 shadow-sticker-sm",
        tones[step.accent],
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-paper font-display text-base font-extrabold text-ink">
          {step.number}
        </span>
        <span className="text-eyebrow">{step.kicker}</span>
      </div>
      <h3 className="text-h3 mt-5">{step.title}</h3>
      <p className="mt-2 text-sm leading-relaxed">{step.description}</p>
    </article>
  );
}
