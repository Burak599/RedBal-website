import { cn } from "@/lib/utils";

function TickerRow({
  items,
  duplicate = false,
}: {
  items: string[];
  duplicate?: boolean;
}) {
  return (
    <ul
      aria-hidden={duplicate ? "true" : undefined}
      className="flex shrink-0 items-center gap-x-6 gap-y-2 pr-6 font-display text-sm font-black italic uppercase tracking-[0.12em] motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0 sm:text-base"
    >
      {items.map((item) => (
        <li key={item} className="flex items-center gap-6 whitespace-nowrap">
          <span>{item}</span>
          <span className="h-2 w-2 shrink-0 rotate-45 bg-red" />
        </li>
      ))}
    </ul>
  );
}

/** Process-word ticker on a yellow band. Each row is duplicated for a seamless loop; reduced motion shows one static wrapped row. */
export function Ticker({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden border-y-2 border-ink bg-yellow py-3 text-ink motion-reduce:flex-wrap motion-reduce:justify-center",
        className,
      )}
    >
      <div className="flex shrink-0 animate-ticker group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:shrink motion-reduce:animate-none">
        <TickerRow items={items} />
      </div>
      <div
        aria-hidden="true"
        className="flex shrink-0 animate-ticker group-hover:[animation-play-state:paused] motion-reduce:hidden"
      >
        <TickerRow items={items} duplicate />
      </div>
    </div>
  );
}
