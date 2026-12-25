import { cn } from "@/lib/utils";

/** Yellow / black racing checker band (decorative). */
export function CheckerStrip({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("checker-strip h-3 w-full", className)}
    />
  );
}

/** Slanted speed bars — yellow, red and white (decorative). */
export function SpeedBars({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center gap-1.5", className)}
    >
      <span className="h-2.5 w-10 -skew-x-[18deg] bg-red" />
      <span className="h-2.5 w-16 -skew-x-[18deg] bg-yellow" />
      <span className="h-2.5 w-6 -skew-x-[18deg] bg-white" />
    </div>
  );
}
