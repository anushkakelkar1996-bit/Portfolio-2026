// Content for the homepage: the sidebar sentence, the work cards, the
// project cards and the About section all read from here.

export type Job = {
  company: string;
  role: string;
  years: string;
  short: string; // one line for the sidebar hover card
  long: string; // the fuller line in About
  logo: { bg: string; fg: string };
  anchor?: string; // id of the work card this job links to
};

export const jobs: Job[] = [
  {
    company: "Housecall Pro",
    role: "Product designer",
    years: "2025 – now",
    short: "AI pricing and payments",
    long: "AI pricing and payments: drafting what a job costs, then getting it paid.",
    logo: { bg: "#e1e9f8", fg: "var(--sky-ink)" },
    anchor: "housecall",
  },
  {
    company: "GoFundMe",
    role: "Product designer, contract",
    years: "2024",
    short: "Consumer fundraising and giving",
    // [REPLACE: a fuller line about your GoFundMe work]
    long: "Consumer fundraising and giving.",
    logo: { bg: "#e3eedc", fg: "var(--moss)" },
    anchor: "gofundme",
  },
  {
    company: "Therapize",
    role: "Co-founder, lead designer",
    years: "2020 – 2023",
    short: "Mental health marketplace, ~65K people",
    long: "A mental health marketplace for South Asians, used by ~65K people in 40 countries.",
    logo: { bg: "#fbe5ee", fg: "var(--rose-ink)" },
  },
  {
    company: "Dasra",
    role: "Product designer",
    years: "2019 – 2020",
    short: "Learning tools reaching ~50K people",
    long: "Websites and learning tools for programs backed by partners like the Gates Foundation, reaching ~50K people.",
    logo: { bg: "#f6e7b0", fg: "#9a7b1c" },
  },
];

export type Mock = "gfm" | "hcp" | "pay" | "mar" | "goal" | "dig";

// Background tint behind each mockup.
export const tints: Record<Mock, string> = {
  gfm: "linear-gradient(160deg,#f2f7ef,#dcead6)",
  hcp: "linear-gradient(160deg,#eef3fb,#d9e5f7)",
  pay: "linear-gradient(160deg,#fcf1f5,#f4dce6)",
  mar: "linear-gradient(160deg,#fcf3f6,#f2e0e9)",
  goal: "linear-gradient(160deg,#fdf8e6,#f4e7bc)",
  dig: "#faf5e2",
};

// One screen in a case study reel. Set `src` to an image or a short muted
// video in public/ (for example /work/hcp/draft.mp4); without it a
// placeholder sketch shows.
export type ReelScreen = { label: string; src?: string; hold?: number };

export type WorkCard = {
  mock: Mock;
  id?: string;
  title: string;
  meta: string;
  description: string;
  href?: string;
  wide?: boolean;
  // The lead card is a split: story and numbers left, product right.
  split?: {
    role: string;
    year: string;
    headline: string;
    story: string;
    stats: { value: string; label: string }[];
    reel?: ReelScreen[];
  };
};

export const work: WorkCard[] = [
  {
    mock: "hcp",
    id: "housecall",
    title: "Housecall Pro",
    meta: "AI · Fintech",
    description: "An AI-drafted price you can check in five seconds.",
    href: "/work/housecall-pro",
    wide: true,
    split: {
      role: "Product designer",
      year: "2025",
      headline: "AI pricing people can trust",
      story: "Nobody trusted auto-filled prices. Flagging what's unusual, not hiding it, made people check and send.",
      // [REPLACE: real numbers]
      stats: [
        { value: "[X]%", label: "sent unedited" },
        { value: "[X] s", label: "to review" },
      ],
      // [REPLACE: real screens, with src]
      reel: [
        { label: "AI drafts the price" },
        { label: "Unusual lines get flagged" },
        { label: "Sent for approval" },
        { label: "Paid" },
      ],
    },
  },
  {
    mock: "gfm",
    id: "gofundme",
    title: "GoFundMe",
    meta: "Fintech",
    description: "Showing donors exactly where their money goes, so giving feels safe again.",
    href: "/work/gofundme",
  },
  {
    mock: "pay",
    title: "Housecall Pro",
    meta: "Fintech · Payments",
    description: "Getting paid the moment the job is done.",
  },
];

export type ProjectCard = {
  mock: Mock;
  title: string;
  tags: string;
  description: string;
  href?: string;
};

export const projects: ProjectCard[] = [
  {
    mock: "mar",
    title: "Margin",
    tags: "Side project · AI",
    description: "An AI reading partner that leaves notes in the margin instead of answering for you.",
    href: "/work/margin",
  },
  {
    mock: "goal",
    title: "Goals app",
    tags: "iOS concept",
    description: "Goals you collect like sunsets in jars, not boxes you tick.",
  },
  {
    mock: "dig",
    title: "The Digest",
    tags: "Monthly · 11 issues",
    description: "A guest-check of everything I loved each month.",
  },
];

export const education = {
  school: "University of Washington",
  degree: "Masters in HCI",
  // [REPLACE: graduation year]
  year: "20XX",
};

export const offClock = [
  { title: "Painting and pottery", note: "Gouache, and a lot of wobbly bowls" },
  { title: "The Digest", note: "A monthly list of everything I loved" },
];
