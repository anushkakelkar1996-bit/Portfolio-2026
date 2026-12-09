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
    x: 7,
    y: 10,
    w: 20,
    tilt: -3,
    writeup: {
      why: "I have always lived in between the literary and the visual. I love words, and I love making art. After I moved countries, I started noticing how differently every culture looks at feelings, and how every language keeps words for emotions that exist nowhere else. I wanted to gather those words in one place.",
      built:
        "A book of fifty words, each played in its own language. The voices are ElevenLabs recordings, and the letters light up in step with the voice as each one is spoken. Where a recording is missing, it falls back to the browser's own voice.",
      change: "Record native speakers instead of AI voices, and keep adding words. There are always more.",
      links: [{ label: "Open the book", href: "/no-word-for-it" }],
    },
  },
  {
    id: "1-bit",
    title: "1-Bit",
    kind: "Design + code · Image",
    caption: "Photos the way a 1984 Mac drew them",
    mock: "bit",
    x: 43,
    y: 3,
    w: 14,
    tilt: 1.5,
    writeup: {
      why: "The first Mac screen could only show two things per pixel: on or off, no grey at all. And yet people looked at photographs on it. I wanted to know how.",
      built:
        "Drop in any photo and it redraws in black and white dots using Atkinson dithering, the trick Bill Atkinson wrote for MacPaint. Each pixel snaps to black or white and shares what it got wrong with its neighbours, but only three quarters of it, which is why skies stay clean. Contrast, brightness, dot size and three inks, then save or print. Your photo never leaves the browser.",
      change: "Put other old patterns side by side, like newspaper halftone, and send the result to a real thermal printer.",
      links: [{ label: "Try it", href: "/1-bit" }],
    },
  },
  {
    id: "emulsion",
    title: "Emulsion",
    kind: "Design + code",
    caption: "Develop photos like film, through old stocks and lenses",
    mock: "wip",
    building: true,
    x: 74,
    y: 9,
    w: 17,
    tilt: 2.5,
    writeup: {
      why: "I miss the darkroom. Shooting on film taught me to slow down, and phone photos never quite get that patience back.",
      built: "Pick a photo, pick a film stock and a lens, and develop it in a tray on screen. Grain, halation and faded blacks included.",
      change: "Let people save their own recipes and share them, the way photographers pass around film notes.",
      links: [],
    },
  },
  {
    id: "goals",
    title: "Goals app",
    kind: "iOS concept",
    caption: "Goals you collect like sunsets in jars, not boxes you tick",
    mock: "goal",
    x: 10,
    y: 56,
    w: 17,
    tilt: 2,
    writeup: {
      why: "[REPLACE]",
      built: "[REPLACE]",
      change: "[REPLACE]",
      links: [],
    },
  },
  {
    id: "marginalia",
    title: "Marginalia",
    kind: "Design + code",
    caption: "Voice notes and doodles, turned into pages",
    mock: "wip",
    building: true,
    x: 41.5,
    y: 63,
    w: 17,
    tilt: -1.5,
    writeup: {
      why: "My best writing starts as a voice note or a scribble in a margin, and most of it never makes it anywhere. I wanted a tool that treats those scraps as first drafts, not clutter.",
      built: "Talk or scribble, and it typesets the result into a page you can publish. Your words, your mess, just set in type.",
      change: "Start with one output only, a simple shareable page, before adding templates.",
      links: [],
    },
  },
  {
    id: "digest",
    title: "The Digest",
    kind: "Monthly · 11 issues",
    caption: "A guest-check of everything I loved each month",
    mock: "dig",
    x: 72,
    y: 55,
    w: 18,
    tilt: -2,
    writeup: {
      why: "[REPLACE]",
      built: "[REPLACE]",
      change: "[REPLACE]",
      links: [],
    },
  },
];
