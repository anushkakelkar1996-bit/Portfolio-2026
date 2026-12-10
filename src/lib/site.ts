// Everything that identifies you lives here, so copy changes never mean
// hunting through components.

export const site = {
  name: "Anushka Kelkar",
  shortName: "Ak",
  role: "Senior product designer",
  // The line under your name in the sidebar.
  bio: "Senior product designer with 7 years in fintech, health tech and AI. I design in pixels and code while drinking way too much kombucha.",
  // The availability line just above the contact links. Set to "" to hide it.
  status: "Open to new roles",
  email: "anushkakelkar1996@gmail.com",
  // The live address, for link previews and the sitemap.
  url: "https://www.anushkakelkar.site",
  description:
    "Senior product designer and ex-founder with 7 years designing AI, fintech and health tech products, in Figma and in code.",
};

export type NavLink = {
  label: string;
  href: string;
};

// Contact links. All leave the site.
export const links: NavLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anushkakelkar/" },
  { label: "Résumé", href: "/resume.pdf" },
];

// Set once in next.config.ts when the site is built.
export const lastUpdated = new Date(
  process.env.NEXT_PUBLIC_BUILD_DATE ?? Date.now(),
);
