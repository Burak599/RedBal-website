import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border-2 border-ink bg-paper p-6 shadow-sticker sm:p-7",
        className,
      )}
    >
      {children}
    </div>
  );
}
