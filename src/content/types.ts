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

// How a project shows up in the home grid.
export type Shape = "square" | "wide"; // wide spans both columns
export type ArtifactKind = "desktop" | "phone" | "panel"; // placeholder wireframe until real images

export type Section = {
  title: string; // keeps the default title unless you override it
  body: Block[];
};

export type CaseStudy = {
  slug: string;
  number: string; // "001"
  title: string; // underscores mark the one italic word
  years: string;
  tagline: string; // the outcome, first line under the tile
  summary: string; // one sentence for the case study header
  tone: Tone; // accent tint inside the placeholder artifact
  shape: Shape;
  artifact: ArtifactKind;
  tags: string[]; // callouts on the tile and the second caption line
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
  shape: Shape;
  artifact: ArtifactKind;
  tags: string[];
  href?: string;
};
