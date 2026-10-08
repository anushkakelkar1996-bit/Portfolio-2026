import Link from "next/link";
import type { Tone } from "@/content/types";
import { Emph } from "./Emph";

export type CardItem = {
  key: string;
  href?: string;
  label: string; // "Case 001", for screen readers
  title: string;
  tagline: string;
  years: string;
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
      {/* Thumbnail. Square corners. Placeholder tint until real images
          arrive: swap the label for next/image with the same ratio. */}
      <div
        className={`relative overflow-hidden ${toneClass[item.tone]}`}
        style={{ aspectRatio: item.ratio }}
      >
        <span className="meta absolute bottom-3 left-3" aria-hidden="true">
          Image
        </span>
        {/* Tags slide in on hover and keyboard focus */}
        <ul className="pointer-events-none absolute inset-x-3.5 top-3.5 flex flex-wrap justify-end gap-1.5 opacity-0 transition duration-(--dur-slow) ease-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 -translate-y-1 motion-reduce:translate-y-0">
          {item.tags.map((tag) => (
            <li key={tag} className="meta bg-surface/95 px-2.5 py-1.5 text-fg">
              {tag}
            </li>
          ))}
        </ul>
      </div>

      {/* One line: "Name: description" and the year */}
      <div className="mt-3 flex items-baseline justify-between gap-6">
        <h3 className="text-ui leading-snug transition-colors duration-(--dur-ui) group-hover:text-accent">
          <span className="sr-only">{item.label}. </span>
          <Emph text={item.title} />: {item.tagline}
        </h3>
        <span className="shrink-0 text-[0.875rem] text-fg-muted tabular-nums">
          {item.years}
        </span>
      </div>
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

// Two columns from tablet up, one on phones. Items alternate left and
// right so reading order stays 1, 2, 3 while the columns keep their own
// heights (masonry).
export function CardGrid({ items }: { items: CardItem[] }) {
  const columns = [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];
  return (
    <>
      <ul className="grid gap-8 md:hidden">
        {items.map((item) => (
          <Card key={item.key} item={item} />
        ))}
      </ul>
      <div className="hidden grid-cols-2 items-start gap-4 md:grid">
        {columns.map((col, i) => (
          <ul key={i} className="grid gap-8">
            {col.map((item) => (
              <Card key={item.key} item={item} />
            ))}
          </ul>
        ))}
      </div>
    </>
  );
}
