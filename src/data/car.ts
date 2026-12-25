export type ProcessAccent = "sun" | "sky" | "lime" | "grape" | "brand";

export type CarProcessStep = {
  number: string;
  kicker: string;
  title: string;
  description: string;
  accent: ProcessAccent;
};

/**
 * How a STEM Racing Secondary — Professional car comes together.
 * Generic competition process (see docs/competition.md) — not RedBal-specific claims or results.
 */
export const carProcessSteps: CarProcessStep[] = [
  {
    number: "01",
    kicker: "Design",
    title: "CAD design",
    accent: "sun",
    description:
      "Every part starts as an idea. In the Professional class, teams have near-total design freedom and shape every component — body, wings and wheels — using CAD software such as Autodesk Fusion.",
  },
  {
    number: "02",
    kicker: "Analyse",
    title: "CFD testing",
    accent: "sky",
    description:
      "Before anything is made, ideas are tested in a virtual wind tunnel. Computational fluid dynamics (CFD) tools such as Ansys help the team see how air moves over the car and refine its shape.",
  },
  {
    number: "03",
    kicker: "Manufacture",
    title: "CNC machining",
    accent: "lime",
    description:
      "The car body is machined on a CNC machine from the official STEM Racing model block, while the other components are developed by the team under the competition's technical rules.",
  },
  {
    number: "04",
    kicker: "Test",
    title: "Track testing",
    accent: "grape",
    description:
      "Build, run, measure, adjust. Teams test their car on the track and compare real-world performance with what the design predicted.",
  },
  {
    number: "05",
    kicker: "Race",
    title: "Race day",
    accent: "brand",
    description:
      "Cars pass technical inspection before they hit the track, where races last little more than a second and are often decided by milliseconds.",
  },
];

/** Key facts about the Secondary — Professional class (from docs/competition.md). */
export const carClassFacts: { label: string; value: string }[] = [
  { label: "Design freedom", value: "Near-total — body, wings and wheels developed by the team" },
  { label: "Car body", value: "CNC-machined from the official STEM Racing model block" },
  { label: "Design & Engineering portfolio", value: "10 pages" },
  { label: "Enterprise portfolio", value: "10 pages" },
  { label: "Verbal presentation", value: "10 minutes" },
  { label: "Pathway", value: "Regional Finals → National Finals → World Finals" },
];

/**
 * TODO(content): RedBal's 2027 car details are still in progress.
 * When the team sends the car name, design goal, confirmed specs and images, fill these fields.
 */
export const carProfile: {
  name: string | null;
  designGoal: string | null;
  specs: { label: string; value: string }[];
  gallery: { src: string; alt: string; width: number; height: number }[];
} = {
  name: null,
  designGoal: null,
  specs: [],
  gallery: [],
};
