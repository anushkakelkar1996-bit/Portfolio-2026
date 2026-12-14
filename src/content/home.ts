// Content for the homepage: the sidebar sentence, the work cards, the
// project cards and the About section all read from here.

export type Job = {
  company: string;
  role: string;
  years: string;
  short: string; // one line for the sidebar hover card
  long: string; // the fuller line in About
  // img: the company's real mark. Without one, the first letter shows.
  logo: { bg: string; fg: string; img?: string; size?: string; white?: boolean };
  anchor?: string; // id of the work card this job links to
};

export const jobs: Job[] = [
  {
    company: "Housecall Pro",
    role: "Product designer",
    years: "2025 – Present",
    short: "AI pricing and payments",
    long: "AI pricing and payments: drafting what a job costs, then getting it paid.",
    logo: { bg: "#1f63d6", fg: "#fff", img: "/logos/housecall-pro.png", size: "56%", white: true },
    anchor: "housecall",
  },
  {
    company: "GoFundMe",
    role: "Product designer, contract",
    years: "2024",
    short: "Consumer fundraising and giving",
    long: "Redesigned how donors choose monthly giving at checkout, lifting retention 18%, shipped to 8M+ users.",
    logo: { bg: "#02a95c", fg: "#fff", img: "/work/gofundme/sun.png", size: "64%" },
    anchor: "gofundme",
  },
  {
    company: "Therapize",
    role: "Co-founder, senior product designer",
    years: "2021 – 2023",
    short: "Mental health marketplace, ~65K people",
    long: "A mental health marketplace for South Asians, used by ~65K people in 40 countries.",
    logo: { bg: "#277a4b", fg: "#fff", img: "/logos/therapize.svg", size: "100%" },
    anchor: "therapize",
  },
  {
    company: "Dasra",
    role: "Product designer",
    years: "2019 – 2021",
    short: "Learning tools reaching ~50K people",
    long: "Websites and learning tools for programs backed by partners like the Gates Foundation, reaching ~50K people.",
    logo: { bg: "#f16522", fg: "#fff", img: "/logos/dasra.png", size: "100%" },
  },
];

export type Mock = "gfm" | "hcp" | "pay" | "mar" | "nw" | "goal" | "dig" | "bit" | "wip";

// Background tint behind each mockup.
export const tints: Record<Mock, string> = {
  gfm: "linear-gradient(160deg,#f2f7ef,#dcead6)",
  hcp: "linear-gradient(160deg,#eef3fb,#d9e5f7)",
  pay: "linear-gradient(160deg,#fcf1f5,#f4dce6)",
  mar: "linear-gradient(160deg,#fcf3f6,#f2e0e9)",
  nw: "#fbf7ee",
  goal: "linear-gradient(160deg,#fdf8e6,#f4e7bc)",
  dig: "#faf5e2",
  bit: "linear-gradient(160deg,#f6f6f4,#e6e6e2)",
  wip: "linear-gradient(160deg,#f4f8f7,#e3efec)",
};

// One screen in a case study reel. Set `src` to an image or a short muted
// video in public/ (for example /work/hcp/draft.mp4); without it a
// placeholder sketch shows.
export type ReelScreen = { label: string; src?: string; hold?: number };

// Every work card has the same parts in the same order: logo line, outcome
// headline, story, numbers, and a coded product cover with step bars. The
// first card is the full-width lead; the rest sit side by side.
export type Cover = "hcp" | "fund" | "tax" | "gfm" | "tz";

export type WorkCard = {
  cover: Cover;
  id: string;
  company: string; // matches a job in `jobs`, for the logo chip
  role: string;
  year: string;
  span: string; // full date range for the sidebar index
  index?: string; // sidebar label when one company has two cases
  lead?: boolean; // shown above After Hours; the rest sit under "Earlier work"
  line: string; // one short line under the company in the sidebar index
  headline: string;
  story: string;
  stats: { value: string; label: string }[]; // kept for the case pages; not shown on the cards
  href?: string;
};

// One light, warm stone behind every cover, lit from the top, so the products
// carry the colour. Each cover adds a faint glow in its product colour (home.css).
export const coverTints: Record<Cover, string> = {
  hcp: "linear-gradient(180deg,#f9f8f5,#efede8)",
  fund: "linear-gradient(180deg,#f9f8f5,#efede8)",
  tax: "linear-gradient(180deg,#f9f8f5,#efede8)",
  gfm: "linear-gradient(180deg,#f9f8f5,#efede8)",
  tz: "linear-gradient(180deg,#f9f8f5,#efede8)",
};

export const work: WorkCard[] = [
  {
    cover: "fund",
    id: "hcp-funding",
    company: "Housecall Pro",
    role: "Product designer",
    year: "2026",
    span: "2025–Present",
    index: "HCP · Financing",
    lead: true,
    line: "AI that explains business financing",
    headline: "AI you can trust with business financing",
    story: "Designed an AI assistant that explains three financing offers in dollars, cutting support tickets 24%.",
    stats: [],
    href: "/work/hcp-funding",
  },
  {
    cover: "tax",
    id: "hcp-tax",
    company: "Housecall Pro",
    index: "HCP · Sales tax",
    lead: true,
    role: "Product designer",
    year: "2026",
    span: "2026",
    line: "Verification for AI-generated answers",
    headline: "Verification for AI-generated answers",
    story: "Designed HCP AI answers that explain the tax on every job and check each number first, cutting sales tax tickets 43%.",
    stats: [],
    href: "/work/hcp-tax",
  },
  {
    cover: "gfm",
    id: "gofundme",
    company: "GoFundMe",
    role: "Product designer, contract",
    year: "2024",
    span: "2024",
    lead: true,
    line: "Monthly giving at checkout",
    headline: "Making monthly giving make sense",
    story: "Redesigned how donors choose monthly giving at checkout, lifting retention 18%.",
    stats: [
      { value: "18%", label: "increase in retention" },
      { value: "60%", label: "more Monthly toggle clicks" },
    ],
    href: "/work/gofundme",
  },
  {
    cover: "tz",
    id: "therapize",
    company: "Therapize",
    role: "Co-founder, senior product designer",
    year: "2021 – 2023",
    span: "2021–2023",
    line: "Practice workspace for therapists",
    headline: "One workspace for running a therapy practice",
    story: "Brought notes, plans and client messages out of four tools into one place, and 78% of practitioners moved their whole practice onto it.",
    stats: [
      { value: "12 min", label: "saved on every session note" },
      { value: "78%", label: "of practitioners ran their full practice on Therapize" },
    ],
    href: "/work/therapize",
  },
];

// The Projects row on the homepage: only things designed AND built in code.
// Everything else (concepts, the Digest) lives on /play. Cards still being
// built link to /play until they have a home of their own.
export type ProjectCard = {
  mock: Mock;
  title: string;
  tags: string;
  description: string;
  href?: string;
  building?: boolean;
};

export const projects: ProjectCard[] = [
  {
    mock: "nw",
    title: "No Word For It",
    tags: "Design + code · Voice AI",
    description: "Fifty words English doesn't have, voiced in their own languages. My experiment with unfamiliar words and voice AI.",
    href: "/no-word-for-it",
  },
  {
    mock: "bit",
    title: "1-Bit",
    tags: "Design + code · Image",
    description: "Turn any photo into the kind of picture a 1984 Mac could draw. Black and white dots, nothing else.",
    href: "/1-bit",
  },
];

export const education = {
  school: "University of Washington",
  degree: "MS in Human Centered Design & Engineering",
  year: "2025",
};

// How I work, in About under the photo reel.
// [DRAFT: check each line reads like you before shipping.]
export const howIWork = [
  { title: "Start with the people", note: "I talk to the people who'll use it before I open Figma, and keep talking to them after." },
  { title: "Prototype in real code", note: "I build working prototypes with Claude Code and Cursor, so we test the real thing, edge cases included." },
  { title: "Show it early", note: "PMs, engineers and customers see rough versions early, so the build has fewer surprises." },
  { title: "Decide what success means", note: "Every launch gets the one number it should move, agreed before we ship." },
];

// The photo reel in About. Eight frames read clockwise from the top.
// [REPLACE: drop your photos in public/about/ and set src on each frame.
// Until then each frame shows its tint.]
// pos: which part of the photo stays in the frame (CSS object-position).
// note: the back of the photo, shown when it's opened and flipped.
// [DRAFT notes: rewrite them in your own words.]
export type ReelFrame = { src?: string; alt: string; tint: string; pos?: string; note: string; ratio?: string };
export const reel: ReelFrame[] = [
  { src: "/about/reel-1-top.jpg", alt: "Taking a photo on a film camera at the beach", tint: "#a3b37f", pos: "50% 40%", ratio: "640 / 560", note: "Film makes me slow down. Thirty-six frames, and I only find out what I got a week later." },
  { src: "/about/reel-2.jpg", alt: "A green and white bowl I glazed at the pottery studio", tint: "#bfe1da", pos: "50% 55%", note: "My favourite bowl so far. Still a little wobbly, which is how I know I made it." },
  { src: "/about/reel-3.jpg", alt: "Shooting from the side of a festival stage", tint: "#a9d0dc", pos: "35% 35%", note: "Side of stage, camera up. I love being close to people who are very good at their thing." },
  { src: "/about/reel-4.jpg", alt: "An açaí bowl topped with an orchid, on a drive in Hawaii", tint: "#dcecef", pos: "50% 55%", note: "An orchid on an açaí bowl, somewhere on a drive in Hawaii. Peak vacation me." },
  { src: "/about/reel-5.jpg", alt: "Taking a photo under a plumeria tree", tint: "#8ea36d", pos: "62% 55%", note: "Plumeria everywhere. I took far too many photos of this one tree." },
  { src: "/about/reel-6.jpg", alt: "A can of ginger peach kombucha with dinner", tint: "#f2c9b0", pos: "30% 47%", note: "Ginger peach. The kombucha habit is real, and it is not slowing down." },
];
