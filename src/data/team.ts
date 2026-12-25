export type MemberAccent = "sun" | "sky" | "lime" | "grape" | "brand" | "paper";

export type TeamMember = {
  id: string;
  number: string;
  name: string;
  role: string;
  bio?: string;
  funFact?: string;
  image?: string;
  accent: MemberAccent;
  isPlaceholder: boolean;
};

/**
 * TODO(content): the team will send the six members' names/display names, roles and optional bios/photos.
 * Replace these placeholder entries (never invent names). Keep `number` as 01–06 and set `isPlaceholder: false`.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "member-01",
    number: "01",
    name: "Team member 01",
    role: "Role to be announced",
    accent: "sun",
    isPlaceholder: true,
  },
  {
    id: "member-02",
    number: "02",
    name: "Team member 02",
    role: "Role to be announced",
    accent: "sky",
    isPlaceholder: true,
  },
  {
    id: "member-03",
    number: "03",
    name: "Team member 03",
    role: "Role to be announced",
    accent: "lime",
    isPlaceholder: true,
  },
  {
    id: "member-04",
    number: "04",
    name: "Team member 04",
    role: "Role to be announced",
    accent: "grape",
    isPlaceholder: true,
  },
  {
    id: "member-05",
    number: "05",
    name: "Team member 05",
    role: "Role to be announced",
    accent: "brand",
    isPlaceholder: true,
  },
  {
    id: "member-06",
    number: "06",
    name: "Team member 06",
    role: "Role to be announced",
    accent: "paper",
    isPlaceholder: true,
  },
];

/** Confirmed name meaning. */
export const nameMeaning =
  'RedBal takes its name from "Red" and BAL, the initials of Bornova Anadolu Lisesi.';

/**
 * Team story — English draft polished from the team's Turkish text.
 * TODO(content): awaiting final sign-off from the team (2025/2026 years and "representatives/presentation" wording).
 */
export const teamStoryParagraphs = [
  "In 2025 we wanted to enter STEM Racing, but the competition was not yet available in Türkiye. When we learned it was launching here in 2026, we invited its representatives to our school and hosted a presentation for students.",
  "After a long selection process, we set out to build the strongest team our school could field. Today RedBal is a six-student team from Bornova Anadolu Lisesi in İzmir, competing in the Secondary — Professional class for the 2027 season.",
];

/**
 * TODO(content): mentor/teacher details are not supplied yet. When they arrive, fill this list
 * (e.g. { name: "…", role: "Team mentor" }) and the section will appear on /team.
 */
export const mentors: { name: string; role: string }[] = [];
