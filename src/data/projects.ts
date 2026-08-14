export type Project = {
  slug: string;
  index: string;
  title: string;
  dek: string;
  tags: string[];
};

// Replace with your real three. Per the project brief: three sharp case
// studies beat six generic ones. Cut anything that doesn't prove the
// positioning sentence.
export const projects: Project[] = [
  {
    slug: "gofundme",
    index: "01",
    title: "GoFundMe — [working title]",
    dek: "[One sentence: the AI-specific or trust-specific problem this project solved, not a feature description.]",
    tags: ["Fintech", "Trust"],
  },
  {
    slug: "housecall-pro-ai",
    index: "02",
    title: "Housecall Pro — [AI project working title]",
    dek: "[One sentence naming the AI-specific failure this addressed.]",
    tags: ["AI", "SMB SaaS"],
  },
  {
    slug: "margin",
    index: "03",
    title: "Margin",
    dek: "[One sentence: self-directed AI reading tool, the trust or attention problem it addresses.]",
    tags: ["Self-directed", "AI"],
  },
];
