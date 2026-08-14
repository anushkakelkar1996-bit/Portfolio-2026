import { ReactNode } from "react";
import { CaseStudySideNav } from "./CaseStudySideNav";

/**
 * The reusable shell every case study is built on. Import this once per
 * case study page and pass the six sections as children (use
 * CaseStudySection for each). Keeping this identical across projects is
 * what makes the portfolio read as a system rather than six one-off pages.
 */
export function CaseStudyTemplate({
  eyebrow,
  title,
  dek,
  meta,
  children,
}: {
  eyebrow: string; // e.g. "Case study"
  title: string; // project name
  dek: string; // one-sentence summary of the AI-specific problem
  meta: { label: string; value: string }[]; // role, timeline, team, tools
  children: ReactNode;
}) {
  return (
    <article>
      <div className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12">
          <p className="font-mono text-xs uppercase tracking-wider text-signal mb-4">
            {eyebrow}
          </p>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.05] max-w-3xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted leading-relaxed">
            {dek}
          </p>
          <dl className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                  {m.label}
                </dt>
                <dd className="mt-1 text-sm">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-4 flex gap-16">
        <CaseStudySideNav />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </article>
  );
}
