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

export type Section = {
  title: string; // keeps the default title unless you override it
  body: Block[];
};

export type CaseStudy = {
  slug: string;
  number: string; // "001"
  title: string; // underscores mark the one italic word
  years: string;
  summary: string; // one sentence for the home list and page header
  tone: "moss" | "sage" | "kraft"; // placeholder preview tint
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
  years: string;
  summary: string;
  href?: string;
};
