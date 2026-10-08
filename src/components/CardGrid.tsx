import Link from "next/link";
import type { Tone } from "@/content/types";
import { Emph } from "./Emph";

export type CardItem = {
  key: string;
  href?: string;
  label: string; // "Case 001"
  title: string;
  years: string;
  summary: string;
  tone: Tone;
  ratio: string;
  tags: string[];
};

// Background plus a label color that passes AA on it.
const toneClass: Record<Tone, string> = {
  moss: "bg-moss text-cream",
  sage: "bg-sage text-ink",
  kraft: "bg-kraft text-ink",
};

function Card({ item }: { item: CardItem }) {
  const body = (
    <>
      {/* Thumbnail. Placeholder tint until real images arrive: swap the
          inner div for next/image with the same aspect ratio. */}
      <div
        className={`relative overflow-hidden ${toneClass[item.tone]}`}
        style={{ aspectRatio: item.ratio }}
      >
        <span className="meta absolute bottom-3 left-3" aria-hidden="true">
          Image
        </span>
        {/* Tags slide in on hover and keyboard focus */}
        <ul className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap justify-end gap-1.5 opacity-0 transition duration-(--dur-slow) ease-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 -translate-y-1 motion-reduce:translate-y-0">
          {item.tags.map((tag) => (
            <li key={tag} className="meta bg-surface/95 px-2.5 py-1.5 text-fg">
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-4">
        <h3 className="text-[1.1875rem] leading-snug transition-colors duration-(--dur-ui) group-hover:text-accent">
          <Emph text={item.title} />
        </h3>
        <span className="meta shrink-0 text-fg-muted">{item.years}</span>
      </div>
      <p className="mt-1 text-small text-fg-muted">
        <span className="sr-only">{item.label}. </span>
        {item.summary}
      </p>
    </>
  );

  return (
    <li>
      {item.href ? (
        <Link href={item.href} className="group block">
          {body}
        </Link>
      ) : (
        <div className="group">{body}</div>
      )}
    </li>
  );
}

// Two columns on tablet and up, one on phones. Items alternate left and
// right so reading order stays 1, 2, 3 while columns keep their own heights.
export function CardGrid({ items }: { items: CardItem[] }) {
  const columns = [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];
  return (
    <>
      <ul className="grid gap-10 md:hidden">
        {items.map((item) => (
          <Card key={item.key} item={item} />
        ))}
      </ul>
      <div className="hidden grid-cols-2 items-start gap-5 md:grid">
        {columns.map((col, i) => (
          <ul key={i} className="grid gap-10">
            {col.map((item) => (
              <Card key={item.key} item={item} />
            ))}
          </ul>
        ))}
      </div>
    </>
  );
}
