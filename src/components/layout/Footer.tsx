import Link from "next/link";
import { siteConfig } from "@/data/site";
import { CheckerStrip } from "@/components/ui/Decorations";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <CheckerStrip />
      <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm leading-relaxed text-muted">
              Six students from {siteConfig.school} in {siteConfig.location},
              designing, engineering and racing a miniature Formula 1-style car
              in {siteConfig.competition}.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-md border border-yellow/40 px-3 py-1.5 font-display text-xs font-bold italic uppercase tracking-wider text-yellow">
                Season {siteConfig.season}
              </span>
              <span className="rounded-md border border-red/50 px-3 py-1.5 font-display text-xs font-bold italic uppercase tracking-wider text-red-bright">
                {siteConfig.className}
              </span>
            </div>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-eyebrow text-yellow">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/85 underline-offset-4 transition-colors hover:text-yellow hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-eyebrow text-yellow">Connect</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all text-white/85 underline-offset-4 transition-colors hover:text-yellow hover:underline"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 underline-offset-4 transition-colors hover:text-yellow hover:underline"
                >
                  Instagram {siteConfig.instagramHandle}
                </a>
              </li>
              <li className="pt-1 text-sm text-muted">
                {siteConfig.school}
                <br />
                {siteConfig.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.founded} {siteConfig.name} · {siteConfig.school}
          </p>
          <p>
            STEM Racing (formerly F1 in Schools) · Season {siteConfig.season}
          </p>
        </div>
      </div>
    </footer>
  );
}
