import Link from "next/link";
import type { CaseStudy } from "@/content/types";
import { ArrowInternal } from "./Arrows";
import { Emph } from "./Emph";

const toneClass: Record<CaseStudy["tone"], string> = {
  moss: "bg-moss text-cream",
  sage: "bg-sage text-ink",
  kraft: "bg-kraft text-ink",
};

// Text-first rows. On wide screens with a mouse, a preview tile fades in
// beside the hovered (or keyboard-focused) row. The tile's column is always
// reserved, so nothing shifts when it appears.
export function WorkList({ items }: { items: CaseStudy[] }) {
  return (
    <ul className="border-b border-rule">
      {items.map((item) => (
        <li key={item.slug}>
          <Link
            href={`/work/${item.slug}`}
            className="group grid gap-x-10 border-t border-rule py-7 lg:grid-cols-[1fr_14rem] lg:items-center"
          >
            <div>
              <p className="meta flex justify-between gap-4 text-fg-muted">
                <span>Case {item.number}</span>
                <span>{item.years}</span>
              </p>
              <h3 className="text-title mt-3 flex items-baseline gap-3 transition-colors duration-(--dur-ui) group-hover:text-accent">
                <span>
                  <Emph text={item.title} />
                </span>
                <ArrowInternal />
              </h3>
              <p className="mt-2 max-w-measure text-fg-muted">{item.summary}</p>
            </div>

            <div
              aria-hidden="true"
              className={`meta hidden aspect-[4/3] items-end rounded-hair p-3 opacity-0 transition duration-(--dur-slow) ease-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 translate-y-1 motion-reduce:translate-y-0 lg:flex ${toneClass[item.tone]}`}
            >
              Preview, case {item.number}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
