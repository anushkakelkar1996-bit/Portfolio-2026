import type { Experiment } from "@/content/types";

export function ExperimentList({ items }: { items: Experiment[] }) {
  return (
    <ul className="border-b border-rule">
      {items.map((item, i) => (
        <li key={i} className="border-t border-rule py-6">
          <p className="meta flex justify-between gap-4 text-fg-muted">
            <span>Exp {String(i + 1).padStart(2, "0")}</span>
            <span>{item.years}</span>
          </p>
          <h3 className="mt-3 text-[1.375rem] leading-tight">{item.name}</h3>
          <p className="mt-2 max-w-measure text-fg-muted">{item.summary}</p>
        </li>
      ))}
    </ul>
  );
}
