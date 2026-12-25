import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ArrowTone = "light" | "ink" | "dark";

const tones: Record<ArrowTone, string> = {
  light:
    "text-brand-strong decoration-brand/50 hover:text-ink hover:decoration-ink",
  ink: "text-ink decoration-ink/40 hover:text-brand-strong hover:decoration-brand-strong",
  dark: "text-sun decoration-sun/60 hover:text-paper hover:decoration-paper",
};

export function ArrowLink({
  href,
  children,
  tone = "light",
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: ArrowTone;
  className?: string;
}) {
  const classes = cn(
    "group inline-flex items-center gap-1.5 font-sans text-[0.95rem] font-bold underline decoration-2 underline-offset-4 transition-colors",
    tones[tone],
    className,
  );

  const content = (
    <>
      {children}
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-150 group-hover:translate-x-1"
      >
        →
      </span>
    </>
  );

  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
