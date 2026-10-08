import { CardGrid, type CardItem } from "@/components/CardGrid";
import { Sidebar } from "@/components/Sidebar";
import { Threshold } from "@/components/Threshold";
import { TopBar } from "@/components/TopBar";
import { experiments } from "@/content/experiments";
import { caseStudies } from "@/content/work";

const work: CardItem[] = caseStudies.map((c) => ({
  key: c.slug,
  href: `/work/${c.slug}`,
  label: `Case ${c.number}`,
  title: c.title,
  years: c.years,
  summary: c.summary,
  tone: c.tone,
  ratio: c.ratio,
  tags: c.tags,
}));

const play: CardItem[] = experiments.map((e, i) => ({
  key: `exp-${i}`,
  href: e.href,
  label: `Experiment ${String(i + 1).padStart(2, "0")}`,
  title: e.name,
  years: e.years,
  summary: e.summary,
  tone: e.tone,
  ratio: e.ratio,
  tags: e.tags,
}));

function SectionHeading({ n, children }: { n: string; children: string }) {
  return (
    <div className="mb-6 flex items-baseline gap-3">
      <span className="meta text-fg-muted">{n}</span>
      <h2 className="text-[1.75rem] leading-none">{children}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <TopBar />
      <Threshold />

      <div className="mx-auto max-w-page px-gutter pt-12 lg:grid lg:grid-cols-[clamp(15rem,24vw,20rem)_1fr] lg:gap-x-12 lg:pt-16">
        <aside className="mb-16 lg:mb-0">
          <div className="lg:sticky lg:top-[calc(var(--bar-h)+1.5rem)]">
            <Sidebar />
          </div>
        </aside>

        <main id="content" tabIndex={-1} className="min-w-0 pb-section outline-none">
          <section id="work" className="scroll-mt-[calc(var(--bar-h)+1.5rem)]">
            <SectionHeading n="01">Work</SectionHeading>
            <CardGrid items={work} />
          </section>

          <section id="play" className="mt-section scroll-mt-[calc(var(--bar-h)+1.5rem)]">
            <SectionHeading n="02">Play</SectionHeading>
            <p className="-mt-2 mb-8 max-w-measure text-fg-muted">
              [REPLACE: one line framing your AI side projects.]
            </p>
            <CardGrid items={play} />
          </section>
        </main>
      </div>
    </>
  );
}
