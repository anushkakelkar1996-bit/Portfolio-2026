// The shape every case study must follow. TypeScript enforces it: leave out
// a section and the build fails, so no case study can skip the reflection.

export type Block =
  | { type: "p"; text: string }
  | {
      type: "figure";
      caption: string;
      alt: string;
      // Placeholder until real images arrive. Swap for { src } later.
      aspect?: "wide" | "square" | "tall";
    };

export type Tone = "moss" | "sage" | "kraft";

export type Section = {
  title: string; // keeps the default title unless you override it
  body: Block[];
};

export type CaseStudy = {
  slug: string;
  number: string; // "001"
  title: string; // underscores mark the one italic word
  years: string;
  tagline: string; // short, for the card: "GoFundMe: <tagline>"
  summary: string; // one sentence for the case study header
  tone: Tone; // placeholder thumbnail tint
  ratio: string; // thumbnail aspect ratio, e.g. "4 / 5". Mixed ratios give the grid its rhythm
  tags: string[]; // slide in on hover
  meta: { label: string; value: string }[];
  sections: {
    setup: Section;
    problem: Section;
    constraints: Section;
    decisions: Section;
    outcome: Section;
    differently: Section;
  };
};

export type Experiment = {
  name: string;
  tagline: string;
  years: string;
  tone: Tone;
  ratio: string;
  tags: string[];
  href?: string;
};
