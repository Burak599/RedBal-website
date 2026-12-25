export type TimelineAccent = "sky" | "sun" | "lime" | "grape" | "brand";

export type TimelineEntry = {
  year: string;
  title: string;
  description: string;
  accent: TimelineAccent;
};

/**
 * Journey milestones built from the team's founding story.
 * TODO(content): the team will send season 2027 milestones, competitions and results — add confirmed entries only.
 */
export const timelineEntries: TimelineEntry[] = [
  {
    year: "2025",
    title: "The spark",
    description:
      "We wanted to enter STEM Racing, but the competition was not yet available in Türkiye.",
    accent: "sky",
  },
  {
    year: "2026",
    title: "RedBal is born",
    description:
      "When we learned STEM Racing was launching in Türkiye, we invited its representatives to our school and hosted a presentation. After a long selection process, RedBal came together as a six-student team.",
    accent: "sun",
  },
  {
    year: "2027",
    title: "Season 2027",
    description:
      "RedBal takes on the Secondary — Professional class, where teams develop their own car from the first CAD sketch to race day.",
    accent: "brand",
  },
];

/** STEM Racing competition pathway (Secondary — Professional teams can compete at every level). */
export const pathwaySteps: { number: string; title: string; description: string }[] = [
  {
    number: "01",
    title: "Regional Finals",
    description:
      "Teams bring their car, portfolios and presentation in front of judges, aiming to progress to the next stage.",
  },
  {
    number: "02",
    title: "National Finals",
    description:
      "The best regional teams step up to the national stage, where every detail of the project is put to the test.",
  },
  {
    number: "03",
    title: "World Finals",
    description:
      "The Aramco STEM Racing World Finals brings together the strongest teams from around the world.",
  },
];

/** Verified team facts shown on the Journey page. */
export const journeyFacts: { label: string; value: string }[] = [
  { label: "Founded", value: "2026" },
  { label: "School", value: "Bornova Anadolu Lisesi" },
  { label: "Location", value: "İzmir, Türkiye" },
  { label: "Class", value: "Secondary — Professional" },
  { label: "Season", value: "2027" },
  { label: "Team size", value: "6 students" },
];
