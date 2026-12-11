// After Hours: the side builds on the homepage ring. Order is the order on
// the ring and the bench. `cover` picks the animated cover drawn on the card
// (see components/home/AfterHours.tsx). `why` is what it is; `motive`, when
// there is one, is why I made it.

export type AhType = "Tool" | "Experiment" | "Collection";
export type AhCover = "nw" | "mughal" | "cue" | "posy" | "typed" | "shelf" | "bit" | "contrast";

export type AhItem = {
  name: string;
  type: AhType;
  tags: string;
  cover: AhCover;
  href: string;
  pitch: string;
  why: string;
  motive?: string;
};

// Two sentences of setup, then the point. On phones they break into two paragraphs.
export const ahIntro = [
  "I’ve always loved learning about new technology by building fast and diving into tools through niche side projects.",
  "I have so many thoughts on what makes a side project good: in a time when it’s possible to build virtually anything in minutes, intentionality and care in design feel more important than ever. Here are the side builds I’ve enjoyed most this last year.",
];

export const ahTypes: { type: AhType; plural: string }[] = [
  { type: "Tool", plural: "Tools" },
  { type: "Experiment", plural: "Experiments" },
  { type: "Collection", plural: "Collections" },
];

export const ahItems: AhItem[] = [
  {
    name: "No Word For It",
    type: "Experiment",
    tags: "Design + code · Voice AI",
    cover: "nw",
    href: "/no-word-for-it",
    pitch: "Fifty words English doesn’t have, said out loud",
    why: "Fifty words English doesn’t have, each said in its own language while its letters light up with the voice.",
  },
  {
    name: "Mughal Art Archive",
    type: "Collection",
    tags: "Design + code · WebGL",
    cover: "mughal",
    href: "https://south-asian-art.vercel.app",
    pitch: "Miniature paintings through a lens you can drag",
    why: "Miniature paintings seen through a lens you drag around, drawn live from open museum collections.",
  },
  {
    name: "Cue",
    type: "Tool",
    tags: "Design + code · Motion · 2026",
    cover: "cue",
    href: "/cue",
    pitch: "Small animations, designed once and shipped exactly",
    why: "Cue is a small library of animations for apps and websites, like a loading state, a success check or an error shake. You can try each one, adjust how fast it moves, and copy the code.",
    motive:
      "I made it because animations often get lost between design and code. A designer makes something in Figma, an engineer rebuilds it by eye, and it never feels quite the same. In Cue, each animation is set up once, so what you design is exactly what ships.",
  },
  {
    name: "Flower making pixels",
    type: "Experiment",
    tags: "Design + code · Pixel art",
    cover: "posy",
    href: "/pixel-posy",
    pitch: "Arrange a tiny bouquet, one pixel at a time",
    why: "Arrange a tiny pixel bouquet. Pick a vase, tap flowers to drop them in, then drag the blooms wherever they look best. Save it as a card when you’re happy.",
  },
  {
    name: "Typed",
    type: "Tool",
    tags: "Design + code · Type · 2026",
    cover: "typed",
    href: "/type",
    pitch: "A typeface where every pixel is a character",
    why: "A tiny typeface where every pixel is a character you could type. Write something, pick how it’s drawn, and copy it anywhere plain text goes.",
  },
  {
    name: "fix-contrast",
    type: "Tool",
    tags: "Design + code · Accessibility · Agent skill",
    cover: "contrast",
    href: "/fix-contrast",
    pitch: "Don’t just fail contrast. Fix it, in the same hue",
    why: "Contrast checkers say 3.45:1 fails. This finds the nearest color that passes, in the same hue, so your brand still looks like your brand.",
    motive: "It only ever moves lightness, never hue, and never flips a light color dark. It also ships as a Claude Code skill, so your agent fixes the token and every place it’s used at once.",
  },
  {
    name: "My design shelf",
    type: "Collection",
    tags: "Design + code · Curation",
    cover: "shelf",
    href: "/books",
    pitch: "Twenty-five books that taught me to look closer",
    why: "I keep coming back to these books. They taught me to think, make, design for people and look a little closer.",
    motive: "Twenty-five books on four shelves. The covers are my own typographic takes, and each one links to Bookshop.org, which supports independent bookstores.",
  },
  {
    name: "1-Bit",
    type: "Tool",
    tags: "Design + code · Image",
    cover: "bit",
    href: "/1-bit",
    pitch: "Photos the way a 1984 Mac drew them",
    why: "Any photo redrawn in black and white dots with Atkinson dithering, the trick MacPaint used in 1984.",
  },
];
