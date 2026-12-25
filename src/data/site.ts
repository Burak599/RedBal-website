export type NavItem = {
  label: string;
  href: string;
};

export type SiteLogo = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type SiteConfig = {
  name: string;
  tagline: string;
  shortDescription: string;
  school: string;
  schoolInitials: string;
  location: string;
  season: string;
  founded: number;
  teamSize: number;
  className: string;
  competition: string;
  competitionFormerly: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  logo: SiteLogo | null;
  nav: NavItem[];
};

export const siteConfig: SiteConfig = {
  name: "RedBal",
  tagline: "Fast by design. Red by name.",
  shortDescription:
    "RedBal is the STEM Racing (formerly F1 in Schools) team from Bornova Anadolu Lisesi in İzmir, Türkiye — six students designing, engineering and racing a miniature Formula 1-style car in the Secondary — Professional class.",
  school: "Bornova Anadolu Lisesi",
  schoolInitials: "BAL",
  location: "İzmir, Türkiye",
  season: "2027",
  founded: 2026,
  teamSize: 6,
  className: "Secondary — Professional",
  competition: "STEM Racing",
  competitionFormerly: "F1 in Schools",
  email: "rebalracing@gmail.com",
  instagramHandle: "@bal_bbmyt",
  instagramUrl: "https://www.instagram.com/bal_bbmyt",
  // TODO(content): point to the official logo once placed in public/assets/brand/
  // e.g. { src: "/assets/brand/logo.svg", width: 200, height: 48, alt: "RedBal logo" }
  logo: null,
  nav: [
    { label: "Home", href: "/" },
    { label: "Team", href: "/team" },
    { label: "The Car", href: "/car" },
    { label: "Journey", href: "/journey" },
    { label: "Sponsors", href: "/sponsors" },
    { label: "Contact", href: "/contact" },
  ],
};
