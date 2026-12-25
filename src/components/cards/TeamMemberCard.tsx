import Image from "next/image";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

const tones: Record<TeamMember["accent"], string> = {
  sun: "bg-sun text-ink",
  sky: "bg-sky text-ink",
  lime: "bg-lime text-ink",
  grape: "bg-grape text-white",
  brand: "bg-brand text-white",
  paper: "bg-paper text-ink",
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
          "flex h-full min-h-36 flex-col justify-between rounded-3xl border-2 border-ink p-4 shadow-sticker-sm transition-transform duration-150 hover:-translate-y-1 hover:rotate-[-1deg]",
          tones[member.accent],
        )}
      >
        <span className="font-display text-4xl font-extrabold leading-none tracking-tight">
          {member.number}
        </span>
        <div>
          <p className="font-display text-base font-extrabold leading-tight">
            {member.name}
          </p>
          <p className="mt-1 text-xs font-semibold leading-snug">
            {member.role}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="flex h-full flex-col rounded-3xl border-2 border-ink bg-paper p-4 shadow-sticker transition-transform duration-150 hover:-translate-y-1">
      <div
        className={cn(
          "speed-texture relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl border-2 border-ink p-4",
          tones[member.accent],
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
            className="relative font-display text-6xl font-extrabold leading-none tracking-tight sm:text-7xl"
          >
            {member.number}
          </span>
        )}
      </div>

      <div className="pt-4">
        <p className="text-eyebrow text-brand-strong">Member {member.number}</p>
        <h3 className="text-h3 mt-1.5">{member.name}</h3>
        <p className="mt-1 text-sm font-semibold text-muted">{member.role}</p>
        {member.bio ? (
          <p className="mt-3 text-sm leading-relaxed text-muted">{member.bio}</p>
        ) : null}
        {member.funFact ? (
          <p className="mt-3 text-sm leading-relaxed">
            <span className="font-bold text-ink">Off the track:</span>{" "}
            <span className="text-muted">{member.funFact}</span>
          </p>
        ) : null}
      </div>
    </article>
  );
}
