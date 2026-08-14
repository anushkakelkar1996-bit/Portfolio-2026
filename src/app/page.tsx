import Link from "next/link";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      {/* Hero: the positioning sentence, stated plainly, near the top */}
      <section className="pt-20 pb-16 border-b border-line">
        <p className="font-mono text-xs uppercase tracking-wider text-signal mb-6">
          Product designer
        </p>
        <h1 className="font-display text-4xl md:text-6xl leading-[1.08] max-w-3xl">
          {/* Replace with your tested positioning sentence from the brief,
              in your own words, not a tagline that could belong to anyone. */}
          I take systems people don&rsquo;t trust — money, health, AI — and
          make them legible enough to act on.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted leading-relaxed">
          [One or two sentences of context: background across fintech,
          wellness, and AI product design, HCI training, and what you&rsquo;re
          looking for next.]
        </p>
      </section>

      {/* Work: three case studies max */}
      <section id="work" className="py-16">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted mb-10">
          Selected work
        </h2>
        <div className="space-y-1">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              className="group flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 py-8 border-t border-line first:border-t-0"
            >
              <span className="font-mono text-sm text-signal shrink-0">
                {p.index}
              </span>
              <h3 className="font-display text-2xl md:text-3xl group-hover:text-signal transition-colors shrink-0 md:w-80">
                {p.title}
              </h3>
              <p className="text-muted max-w-md">{p.dek}</p>
              <div className="ml-auto flex gap-2 shrink-0">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs uppercase tracking-wider text-muted border border-line px-2 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
