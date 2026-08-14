import { CaseStudyTemplate } from "@/components/CaseStudyTemplate";
import { CaseStudySection } from "@/components/CaseStudySection";
import { FramedImage } from "@/components/FramedImage";

// This page is a worked example wired to the playbook's six-part structure.
// Duplicate this file for each real case study and replace every
// bracketed placeholder with your actual project content — nothing here
// is real project data.

export default function GoFundMeCaseStudy() {
  return (
    <CaseStudyTemplate
      eyebrow="Case study — 01"
      title="[Project title]"
      dek="[One sentence naming the specific, non-generic problem — per the playbook, an AI-specific or trust-specific failure, not a UI complaint.]"
      meta={[
        { label: "Role", value: "[Your role]" },
        { label: "Timeline", value: "[Timeframe]" },
        { label: "Team", value: "[Team composition]" },
        { label: "Tools", value: "[Tools used]" },
      ]}
    >
      <CaseStudySection index="01" label="The setup" id="setup">
        <p>
          [One paragraph: what was broken, for whom, and why it mattered.
          No throat-clearing.]
        </p>
        <p className="text-muted">
          [Per the playbook: add one separate sentence naming the
          AI-specific or trust-specific failure — the actual mechanism,
          not a generic UX complaint.]
        </p>
      </CaseStudySection>

      <FramedImage
        src="/placeholder-artifact.svg"
        alt="Placeholder artifact"
        caption="Fig. 01 — [what this artifact shows]"
      />

      <CaseStudySection index="02" label="The real problem" id="real-problem">
        <p>
          [State the reframe as its own beat: &ldquo;The brief said X, the
          real problem was Y.&rdquo; Don&rsquo;t bury it in a paragraph.]
        </p>
      </CaseStudySection>

      <CaseStudySection index="03" label="Constraints" id="constraints">
        <p>
          [Technical, organizational, or trust-related constraint, named
          before any screens. What happens when the model — or system — is
          uncertain, wrong, or has no data?]
        </p>
      </CaseStudySection>

      <CaseStudySection index="04" label="Decision points" id="decisions">
        <p>
          [Two or three moments where you chose between real options. Show
          the option you didn&rsquo;t take and why. Back any non-obvious
          claim with a citation, research finding, or metric.]
        </p>
      </CaseStudySection>

      <FramedImage
        src="/placeholder-artifact.svg"
        alt="Placeholder system view"
        caption="Fig. 02 — system-level view (workflow, IA map, or state diagram)"
      />

      <CaseStudySection index="05" label="The outcome" id="outcome">
        <p>
          [Metrics where you have them, honest framing where you don&rsquo;t.
          If anything is NDA&rsquo;d or unfinished, say so plainly rather
          than implying it shipped cleanly.]
        </p>
      </CaseStudySection>

      <CaseStudySection
        index="06"
        label="What I'd do differently"
        id="reflection"
      >
        <p>
          [One honest, specific line. If you can imagine this sentence on
          someone else&rsquo;s case study, rewrite it.]
        </p>
      </CaseStudySection>
    </CaseStudyTemplate>
  );
}
