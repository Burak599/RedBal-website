import type { ProcessAccent } from "@/data/car";

export const sponsorMailSubject = "Sponsorship enquiry — RedBal";
export const sponsorPackMailSubject = "Sponsor pack request — RedBal";

export type SponsorSupportArea = {
  title: string;
  description: string;
  accent: ProcessAccent;
};

/** Ways sponsorship support helps the team through the 2027 season. */
export const sponsorSupportAreas: SponsorSupportArea[] = [
  {
    title: "Materials & manufacturing",
    description:
      "Help cover the materials, components and machining behind the 2027 car.",
    accent: "yellow",
  },
  {
    title: "Travel & events",
    description:
      "Support the team's journey to competitions and events through the season.",
    accent: "red",
  },
  {
    title: "Tools & software",
    description:
      "Keep the design, analysis and build tools behind the project within reach.",
    accent: "white",
  },
  {
    title: "Team identity",
    description:
      "Grow the team's kit, pit presence and brand as RedBal competes in the Professional class.",
    accent: "yellow",
  },
];

export type SponsorFaq = {
  question: string;
  answer: string;
};

export const sponsorFaqs: SponsorFaq[] = [
  {
    question: "Who can sponsor RedBal?",
    answer:
      "Businesses, organisations and individuals who want to support hands-on STEM learning and a student engineering team from İzmir.",
  },
  {
    question: "How do we get the full sponsorship packages?",
    answer:
      "Our sponsorship packages are ready. Email rebalracing@gmail.com with the subject “Sponsor pack request — RedBal” and we will send you the full details.",
  },
  {
    question: "What does sponsorship support?",
    answer:
      "Your support helps cover the materials, manufacturing, travel and event costs behind RedBal's 2027 STEM Racing season, while putting your brand alongside a team that values engineering and enterprise.",
  },
];
