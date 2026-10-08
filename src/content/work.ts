import type { CaseStudy, Section } from "./types";

// Placeholder sections shared by all three until real content lands.
// Each case study gets its own copy once you start writing.
function placeholderSections(): CaseStudy["sections"] {
  const s = (title: string, prompt: string, figure?: string): Section => ({
    title,
    body: [
      { type: "p", text: `[REPLACE: ${prompt}]` },
      ...(figure
        ? [
            {
              type: "figure" as const,
              caption: `[REPLACE: ${figure}]`,
              alt: "Placeholder image",
              aspect: "wide" as const,
            },
          ]
        : []),
    ],
  });

  return {
    setup: s(
      "The setup",
      "one paragraph. What was broken, for whom, and why it mattered.",
      "caption for the product shot",
    ),
    problem: s(
      "The real problem",
      "the brief said X. The real problem was Y. State the reframe plainly.",
    ),
    constraints: s(
      "Constraints",
      "the technical, organizational, or trust constraint. What happens when the system is wrong or unsure.",
    ),
    decisions: s(
      "Decision points",
      "two or three moments where you chose between real options. Name the option you did not take and why.",
      "caption for the option you rejected",
    ),
    outcome: s(
      "Outcome",
      "metrics where you have them, honest framing where you do not.",
    ),
    differently: s(
      "What I would do differently",
      "one honest, specific line.",
    ),
  };
}

const meta = [
  { label: "Role", value: "[REPLACE]" },
  { label: "Team", value: "[REPLACE]" },
  { label: "Timeline", value: "[REPLACE]" },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "gofundme",
    number: "001",
    title: "GoFundMe",
    years: "[YYYY]",
    tagline: "[REPLACE: the outcome, in a few words]",
    summary:
      "[REPLACE: one specific sentence about the trust problem this project solved.]",
    tone: "moss",
    shape: "square",
    artifact: "panel",
    tags: ["Fintech", "Trust"],
    meta,
    sections: placeholderSections(),
  },
  {
    slug: "housecall-pro",
    number: "002",
    title: "Housecall Pro",
    years: "[YYYY]",
    tagline: "[REPLACE: the outcome, in a few words]",
    summary:
      "[REPLACE: one specific sentence naming the AI failure this addressed.]",
    tone: "kraft",
    shape: "square",
    artifact: "phone",
    tags: ["AI", "SMB SaaS"],
    meta,
    sections: placeholderSections(),
  },
  {
    slug: "margin",
    number: "003",
    title: "Margin",
    years: "[YYYY]",
    tagline: "[REPLACE: the outcome, in a few words]",
    summary:
      "[REPLACE: one specific sentence about this self-directed AI reading tool.]",
    tone: "sage",
    shape: "wide",
    artifact: "desktop",
    tags: ["Self-directed", "AI"],
    meta,
    sections: placeholderSections(),
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
