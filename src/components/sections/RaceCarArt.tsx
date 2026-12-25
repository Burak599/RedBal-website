import { cn } from "@/lib/utils";

/**
 * Flat illustration of a generic miniature Formula 1-style car (decorative — not a claim about RedBal's car).
 * Uses palette tokens so a brand palette swap carries over automatically.
 */
export function RaceCarArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 300"
      aria-hidden="true"
      focusable="false"
      className={cn("h-auto w-full", className)}
    >
      {/* Speed lines */}
      <g strokeLinecap="round" strokeWidth="10" fill="none">
        <line x1="30" y1="96" x2="112" y2="96" stroke="var(--color-paper)" />
        <line x1="8" y1="124" x2="80" y2="124" stroke="var(--color-sky)" />
        <line x1="46" y1="152" x2="102" y2="152" stroke="var(--color-paper)" />
      </g>

      {/* Ground shadow */}
      <ellipse cx="322" cy="258" rx="250" ry="13" fill="var(--color-ink)" opacity="0.18" />

      {/* Rear wing */}
      <g stroke="var(--color-ink)" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
        <path d="M48 74 H62 V136 H48 Q40 136 40 128 V82 Q40 74 48 74 Z" fill="var(--color-sun)" />
        <rect x="62" y="88" width="106" height="18" rx="9" fill="var(--color-ink)" />
        <rect x="80" y="108" width="76" height="10" rx="5" fill="var(--color-brand)" />
        <path d="M128 116 C124 134 122 148 122 164 L144 164 C144 148 150 130 156 112 Z" fill="var(--color-ink)" />
      </g>

      {/* Engine cover / airbox */}
      <g stroke="var(--color-ink)" strokeWidth="7" strokeLinejoin="round">
        <path d="M262 128 C264 102 284 84 314 82 C340 80 358 94 366 112 L366 128 Z" fill="var(--color-brand-strong)" />
        <rect x="276" y="94" width="24" height="12" rx="6" fill="var(--color-ink)" />
      </g>

      {/* Main body */}
      <path
        d="M112 166 L148 140 C182 124 222 118 264 122 L302 128 C320 114 344 106 370 108 L404 114 C456 126 524 146 594 164 L616 172 L616 186 L232 186 L164 186 C138 184 122 178 112 166 Z"
        fill="var(--color-brand)"
        stroke="var(--color-ink)"
        strokeWidth="7"
        strokeLinejoin="round"
      />

      {/* Halo + driver helmet */}
      <circle cx="352" cy="96" r="17" fill="var(--color-sun)" stroke="var(--color-ink)" strokeWidth="6" />
      <path d="M357 89 C365 91 369 97 367 103" fill="none" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" />
      <path d="M320 120 C320 94 338 74 364 76 C384 78 398 96 400 118" fill="none" stroke="var(--color-ink)" strokeWidth="8" strokeLinecap="round" />

      {/* Sidepod */}
      <path
        d="M214 154 C262 138 336 138 406 152 L436 168 L436 186 L214 186 Z"
        fill="var(--color-brand-strong)"
        stroke="var(--color-ink)"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path d="M240 162 C288 150 346 150 398 160" fill="none" stroke="var(--color-sun)" strokeWidth="8" strokeLinecap="round" />
      <path d="M436 164 C490 170 546 177 602 180" fill="none" stroke="var(--color-sun)" strokeWidth="8" strokeLinecap="round" />

      {/* Wheels */}
      <g>
        <circle cx="192" cy="204" r="52" fill="var(--color-ink)" />
        <circle cx="192" cy="204" r="26" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="6" />
        <circle cx="192" cy="204" r="9" fill="var(--color-brand)" stroke="var(--color-ink)" strokeWidth="4" />
      </g>
      <g>
        <circle cx="504" cy="206" r="47" fill="var(--color-ink)" />
        <circle cx="504" cy="206" r="23" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="6" />
        <circle cx="504" cy="206" r="8" fill="var(--color-brand)" stroke="var(--color-ink)" strokeWidth="4" />
      </g>

      {/* Front wing */}
      <g stroke="var(--color-ink)" strokeWidth="7" strokeLinejoin="round">
        <path d="M620 162 H634 Q640 162 640 168 V210 Q640 216 634 216 H620 Z" fill="var(--color-sun)" />
        <rect x="566" y="178" width="72" height="14" rx="7" fill="var(--color-ink)" />
        <rect x="578" y="194" width="58" height="10" rx="5" fill="var(--color-brand)" />
      </g>
    </svg>
  );
}
