import { ReactNode } from "react";

/**
 * The recurring structural unit for every case study, numbered 01-06 to
 * match the six-part structure: Setup, Real Problem, Constraints, Decision
 * Points, Outcome, Reflection. The numbering is real information here (it's
 * a sequence a reader follows), not decoration.
 */
export function CaseStudySection({
  index,
  label,
  id,
  children,
}: {
  index: string; // e.g. "01"
  label: string; // e.g. "The setup"
  id: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-14 border-t border-line first:border-t-0 first:pt-0">
      <div className="flex items-baseline gap-4 mb-6">
        <span className="font-mono text-sm text-signal">{index}</span>
        <h2 className="font-display text-2xl md:text-3xl">{label}</h2>
      </div>
      <div className="prose-case max-w-2xl text-[1.05rem] leading-relaxed text-ink/90 space-y-4">
        {children}
      </div>
    </section>
  );
}
