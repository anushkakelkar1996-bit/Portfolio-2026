import type { Mock } from "./home";

// The Playground canvas (/play). Each piece sits on the dotted canvas at
// x/y (percent of the canvas) with a slight tilt, and opens a short write-up
// when clicked. Captions and write-ups are first person: why I made it, what
// I built, what I'd change. Anything marked [REPLACE] is yours to write.

export type Piece = {
  id: string;
  title: string;
  kind: string; // the small label in the write-up, e.g. "Design + code"
  caption: string; // the note under the piece on the canvas
  mock: Mock;
  building?: boolean;
  // Position on the desktop canvas.
  x: number;
  y: number;
  w: number;
  tilt: number;
  writeup: {
    why: string;
    built: string;
    change: string;
    links: { label: string; href: string }[];
  };
};

export const playIntro = "Things I design and build after hours, mostly to find out how they work.";

export const pieces: Piece[] = [
  {
    id: "no-word-for-it",
    title: "No Word For It",
    kind: "Design + code · Voice AI",
    caption: "Fifty words English doesn't have, said out loud",
    mock: "nw",
    x: 5,
    y: 6,
    w: 31,
    tilt: -3,
    writeup: {
      why: "[REPLACE: why you made it, in your own words]",
      built:
        "A book of fifty words, each played in its own language. The voices are ElevenLabs recordings, and the letters light up in step with the voice as each one is spoken. Where a recording is missing, it falls back to the browser's own voice.",
      change: "[REPLACE: what you'd change or try next]",
      links: [{ label: "Open the book", href: "/no-word-for-it" }],
    },
  },
  {
    id: "building-1",
    title: "[REPLACE: project name]",
    kind: "Design + code",
    caption: "[REPLACE: a short note, like you'd scribble under a print]",
    mock: "wip",
    building: true,
    x: 66,
    y: 4,
    w: 28,
    tilt: 3,
    writeup: {
      why: "[REPLACE]",
      built: "[REPLACE]",
      change: "[REPLACE]",
      links: [],
    },
  },
  {
    id: "goals",
    title: "Goals app",
    kind: "iOS concept",
    caption: "Goals you collect like sunsets in jars, not boxes you tick",
    mock: "goal",
    x: 7,
    y: 60,
    w: 24,
    tilt: 2.5,
    writeup: {
      why: "[REPLACE]",
      built: "[REPLACE]",
      change: "[REPLACE]",
      links: [],
    },
  },
  {
    id: "building-2",
    title: "[REPLACE: project name]",
    kind: "Design + code",
    caption: "[REPLACE: a short note]",
    mock: "wip",
    building: true,
    x: 39,
    y: 66,
    w: 24,
    tilt: -1.5,
    writeup: {
      why: "[REPLACE]",
      built: "[REPLACE]",
      change: "[REPLACE]",
      links: [],
    },
  },
  {
    id: "digest",
    title: "The Digest",
    kind: "Monthly · 11 issues",
    caption: "A guest-check of everything I loved each month",
    mock: "dig",
    x: 71,
    y: 55,
    w: 22,
    tilt: -2.5,
    writeup: {
      why: "[REPLACE]",
      built: "[REPLACE]",
      change: "[REPLACE]",
      links: [],
    },
  },
];
