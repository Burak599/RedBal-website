import Link from "next/link";
import { siteConfig } from "@/data/site";
import { CheckerStrip } from "@/components/ui/Decorations";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="surface-ink bg-ink text-paper">
      <CheckerStrip />
      <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1.1fr]">
          <div>
            <Logo onDark />
            <p className="mt-5 max-w-sm text-paper/80">
              Six students from {siteConfig.school} in {siteConfig.location},
              designing, engineering and racing a miniature Formula 1-style car
              in {siteConfig.competition}.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-paper/25 px-4 py-1.5 font-display text-sm font-extrabold uppercase tracking-wide text-sun">
              Season {siteConfig.season}
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-sun" />
              {siteConfig.className}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-eyebrow text-sun">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-paper/85 underline-offset-4 transition-colors hover:text-sun hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-eyebrow text-sun">Connect</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all text-paper/85 underline-offset-4 transition-colors hover:text-sun hover:underline"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/85 underline-offset-4 transition-colors hover:text-sun hover:underline"
                >
                  Instagram {siteConfig.instagramHandle}
                </a>
              </li>
              <li className="pt-1 text-sm text-paper/70">
                {siteConfig.school}
                <br />
                {siteConfig.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t-2 border-paper/15 pt-6 text-sm text-paper/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.founded} {siteConfig.name} · {siteConfig.school}
          </p>
          <p>STEM Racing (formerly F1 in Schools) · Season {siteConfig.season}</p>
        </div>
      </div>
    </footer>
  );
}
