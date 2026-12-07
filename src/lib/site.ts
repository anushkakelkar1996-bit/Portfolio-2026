// Everything that identifies you lives here, so copy changes never mean
// hunting through components.

export const site = {
  name: "Anushka Kelkar",
  shortName: "Ak",
  role: "Product designer",
  // The line under your name in the sidebar.
  bio: "Product designer with 7 years in fintech, health tech and AI. I design in pixels and code, and I'm always cooking up a side project.",
  // [REPLACE: your public contact email]
  email: "hello@example.com",
  description:
    "Product designer with 7 years across consumer fintech, health tech and AI-powered experiences.",
};

export type NavLink = {
  label: string;
  href: string;
};

// Contact links. All leave the site.
export const links: NavLink[] = [
  // [REPLACE: your LinkedIn URL]
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  // [REPLACE: link to your resume PDF]
  { label: "Résumé", href: "/resume.pdf" },
];

// Set once in next.config.ts when the site is built.
export const lastUpdated = new Date(
  process.env.NEXT_PUBLIC_BUILD_DATE ?? Date.now(),
);
