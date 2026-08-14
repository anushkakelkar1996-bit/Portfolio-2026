"use client";

const SECTIONS = [
  { id: "setup", index: "01", label: "The setup" },
  { id: "real-problem", index: "02", label: "The real problem" },
  { id: "constraints", index: "03", label: "Constraints" },
  { id: "decisions", index: "04", label: "Decision points" },
  { id: "outcome", index: "05", label: "The outcome" },
  { id: "reflection", index: "06", label: "What I'd do differently" },
];

export function CaseStudySideNav() {
  return (
    <nav className="hidden lg:block sticky top-24 self-start w-48 shrink-0">
      <ul className="space-y-3">
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="group flex items-baseline gap-2 font-mono text-xs uppercase tracking-wider text-muted hover:text-ink transition-colors"
            >
              <span className="text-signal">{s.index}</span>
              <span>{s.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export { SECTIONS };
