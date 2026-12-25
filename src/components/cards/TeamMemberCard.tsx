import Image from "next/image";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

const avatarTones: Record<TeamMember["accent"], string> = {
  yellow: "bg-yellow text-ink",
  red: "bg-red text-white",
  white: "bg-white text-ink",
  panel: "bg-panel-2 text-yellow",
};

const compactTones: Record<TeamMember["accent"], string> = {
  yellow: "border-yellow bg-yellow text-ink",
  red: "border-red bg-red text-white",
  white: "border-white bg-white text-ink",
  panel: "border-line bg-panel text-yellow hover:border-yellow",
};

export function TeamMemberCard({
  member,
  compact = false,
}: {
  member: TeamMember;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <article
        className={cn(
          "flex h-full min-h-36 flex-col justify-between rounded-xl border-2 p-4 transition-transform duration-150 hover:-translate-y-1",
          compactTones[member.accent],
        )}
      >
        <span className="font-display text-4xl font-black italic uppercase leading-none tracking-tight">
          {member.number}
        </span>
        <div>
          <p className="font-display text-base font-bold italic uppercase leading-tight">
            {member.name}
          </p>
          <p
            className={cn(
              "mt-1 text-xs font-semibold leading-snug",
              member.accent === "panel" && "text-muted",
            )}
          >
            {member.role}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-panel transition-colors duration-150 hover:border-yellow">
      <div
        className={cn(
          "speed-texture relative flex aspect-[4/3] items-end overflow-hidden border-b border-line p-4",
          avatarTones[member.accent],
        )}
      >
        {member.image ? (
          <Image
            src={member.image}
            alt={`Portrait of ${member.name}`}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="relative font-display text-6xl font-black italic uppercase leading-none tracking-tight sm:text-7xl"
          >
            {member.number}
          </span>
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-0 h-full w-8 -skew-x-[18deg] bg-ink/15"
        />
      </div>

      <div className="p-5">
        <p className="text-eyebrow text-red-bright">Member {member.number}</p>
        <h3 className="text-h3 mt-2 text-white">{member.name}</h3>
        <p className="mt-1.5 text-sm font-semibold text-yellow">
          {member.role}
        </p>
        {member.bio ? (
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {member.bio}
          </p>
        ) : null}
        {member.funFact ? (
          <p className="mt-3 text-sm leading-relaxed">
            <span className="font-bold text-white">Off the track:</span>{" "}
            <span className="text-muted">{member.funFact}</span>
          </p>
        ) : null}
      </div>
    </article>
  );
}
