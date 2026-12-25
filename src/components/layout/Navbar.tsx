"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";

function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedOnPath, setOpenedOnPath] = useState(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Menu closes automatically when navigation changes the pathname.
  const isOpen = open && openedOnPath === pathname;

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const toggleMenu = () => {
    if (isOpen) {
      setOpen(false);
    } else {
      setOpenedOnPath(pathname);
      setOpen(true);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 w-full max-w-[1200px] items-center justify-between gap-3 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[0.92rem] font-bold transition-colors duration-150",
                  active
                    ? "bg-ink text-paper"
                    : "text-ink/80 hover:bg-ink hover:text-paper",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Button
            href="/sponsors"
            variant="primary"
            size="md"
            className="hidden sm:inline-flex"
          >
            Sponsor RedBal
          </Button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-sticker-sm transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {isOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen ? (
        <div
          id="mobile-menu"
          className="border-t-2 border-ink bg-cream lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-[1200px] flex-col gap-1 px-5 pb-6 pt-4 sm:px-8"
          >
            {siteConfig.nav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center justify-between rounded-2xl border-2 px-4 font-display text-xl font-bold transition-colors",
                    active
                      ? "border-ink bg-ink text-paper"
                      : "border-transparent text-ink hover:border-ink hover:bg-paper",
                  )}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-base opacity-60">
                    →
                  </span>
                </Link>
              );
            })}
            <Button
              href="/sponsors"
              variant="primary"
              size="lg"
              onClick={() => setOpen(false)}
              className="mt-3 w-full"
            >
              Sponsor RedBal
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
