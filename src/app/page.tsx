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
  tagline: c.tagline,
  years: c.years,
  tone: c.tone,
  ratio: c.ratio,
  tags: c.tags,
}));

const play: CardItem[] = experiments.map((e, i) => ({
  key: `exp-${i}`,
  href: e.href,
  label: `Experiment ${String(i + 1).padStart(2, "0")}`,
  title: e.name,
  tagline: e.tagline,
  years: e.years,
  tone: e.tone,
  ratio: e.ratio,
  tags: e.tags,
}));

const anchorOffset = "scroll-mt-[calc(var(--bar-h)+0.75rem)]";

export default function Home() {
  return (
    <>
      <TopBar />
      <Threshold />

      {/* Page shell: sidebar + content, 32px apart */}
      <div className="mx-auto max-w-page px-gutter pt-5 lg:grid lg:grid-cols-[var(--sidebar-w)_minmax(0,1fr)] lg:gap-x-(--col-gap)">
        <aside className="mb-14 lg:mb-0">
          <div className="lg:sticky lg:top-[calc(var(--bar-h)+0.75rem)]">
            <Sidebar />
          </div>
        </aside>

        <main id="content" tabIndex={-1} className="min-w-0 outline-none">
          <section id="work" aria-labelledby="work-title" className={anchorOffset}>
            <h2 id="work-title" className="sr-only">
              Work
            </h2>
            <CardGrid items={work} />
          </section>

          <section id="play" className={`mt-18 ${anchorOffset}`}>
            <h2 className="mb-3.5 font-serif text-[1.75rem] leading-tight">Play</h2>
            <p className="mb-6 max-w-[46em] text-fg-muted">
              [REPLACE: one line framing your AI side projects.]
            </p>
            <CardGrid items={play} />
          </section>
        </main>
      </div>
    </>
  );
}
