import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Renders the official logo when `siteConfig.logo` is configured,
 * otherwise a bold text wordmark fallback ("Red" + "Bal").
 */
export function Logo({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  if (siteConfig.logo) {
    return (
      <Link
        href="/"
        aria-label={`${siteConfig.name} — home`}
        className={cn("inline-flex items-center", className)}
      >
        <Image
          src={siteConfig.logo.src}
          alt={siteConfig.logo.alt}
          width={siteConfig.logo.width}
          height={siteConfig.logo.height}
          priority
          className="h-9 w-auto sm:h-10"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "group inline-flex items-center gap-1.5 font-display text-[1.65rem] font-extrabold leading-none tracking-tight sm:text-[1.8rem]",
        onDark ? "text-paper" : "text-ink",
        className,
      )}
    >
      <span
        className={cn(
          "transition-transform duration-150 group-hover:-rotate-3",
          onDark ? "text-brand-bright" : "text-brand",
        )}
      >
        Red
      </span>
      <span>Bal</span>
      <span
        aria-hidden="true"
        className="mt-0.5 inline-block h-2 w-2 rounded-full bg-sun ring-2 ring-ink"
      />
    </Link>
  );
}
