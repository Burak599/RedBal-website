import { cn } from "@/lib/utils";

type StatTone = "yellow" | "red" | "dark";

const tones: Record<StatTone, { box: string; value: string; label: string }> = {
  yellow: {
    box: "border-yellow bg-yellow",
    value: "text-ink",
    label: "text-ink",
  },
  red: {
    box: "border-red bg-red",
    value: "text-yellow",
    label: "text-white",
  },
  dark: {
    box: "border-line bg-panel",
    value: "text-yellow",
    label: "text-muted",
  },
};

export function StatCard({
  value,
  label,
  tone = "dark",
  className,
}: {
  value: string;
  label: string;
  tone?: StatTone;
  className?: string;
}) {
  const t = tones[tone];

  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between gap-3 rounded-xl border-2 p-5 sm:p-6",
        t.box,
        className,
      )}
    >
      <span
        className={cn(
          "font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-black italic uppercase leading-none tracking-tight",
          t.value,
        )}
      >
        {value}
      </span>
      <span className={cn("text-eyebrow", t.label)}>{label}</span>
    </div>
  );
}
