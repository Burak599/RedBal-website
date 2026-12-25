import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Renders the official logo when `siteConfig.logo` is configured,
 * otherwise a bold italic wordmark fallback ("Red" + "Bal") with a yellow slash.
 */
export function Logo({ className }: { className?: string }) {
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
        "group inline-flex items-center font-display text-[1.75rem] font-black italic uppercase leading-none tracking-tight",
        className,
      )}
    >
      <span className="text-red-bright transition-colors group-hover:text-red">
        Red
      </span>
      <span className="text-white">Bal</span>
      <span
        aria-hidden="true"
        className="ml-1.5 inline-block h-4 w-1.5 -skew-x-[18deg] bg-yellow transition-transform duration-150 group-hover:translate-x-0.5"
      />
    </Link>
  );
}
