import { cn } from "@/lib/utils";

type StatTone = "sun" | "sky" | "lime" | "brand" | "grape" | "ink";

const tones: Record<StatTone, string> = {
  sun: "bg-sun text-ink",
  sky: "bg-sky text-ink",
  lime: "bg-lime text-ink",
  brand: "bg-brand text-white",
  grape: "bg-grape text-white",
  ink: "bg-ink text-paper",
};

export function StatCard({
  value,
  label,
  tone = "sun",
  className,
}: {
  value: string;
  label: string;
  tone?: StatTone;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between gap-3 rounded-3xl border-2 border-ink p-5 shadow-sticker sm:p-6",
        tones[tone],
        className,
      )}
    >
      <span className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[0.95] tracking-tight">
        {value}
      </span>
      <span className="text-eyebrow opacity-90">{label}</span>
    </div>
  );
}
