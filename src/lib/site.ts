// Everything that identifies you lives here, so copy changes never mean
// hunting through components.

export const site = {
  name: "Anushka Kelkar",
  shortName: "Ak",
  role: "Senior product designer",
  // Draft from the brief. Underscores mark the one italic word.
  positioning:
    "I take systems people don't trust, like money, health, and AI, and make them _legible_ enough to act on.",
  // Top-bar clock. [REPLACE: your city and its IANA time zone]
  city: "Seattle",
  timeZone: "America/Los_Angeles",
  description:
    "Senior product designer working on systems people don't trust, like money, health, and AI.",
};

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

// Numbering is generated from order, so reordering never breaks it.
export const sections: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Play", href: "/#play" },
  { label: "About", href: "/about" },
];

export const links: NavLink[] = [
  // [REPLACE: your public contact email]
  { label: "Email", href: "mailto:hello@example.com", external: true },
  // [REPLACE: your LinkedIn URL]
  { label: "LinkedIn", href: "https://www.linkedin.com/", external: true },
  // [REPLACE: link to your resume PDF]
  { label: "Resume", href: "/resume.pdf", external: true },
];

// Set once in next.config.ts when the site is built.
export const lastUpdated = new Date(
  process.env.NEXT_PUBLIC_BUILD_DATE ?? Date.now(),
);
