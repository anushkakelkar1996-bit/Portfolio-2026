import { ExperimentList } from "@/components/ExperimentList";
import { Hero } from "@/components/Hero";
import { IndexNav } from "@/components/IndexNav";
import { WorkList } from "@/components/WorkList";
import { experiments } from "@/content/experiments";
import { caseStudies } from "@/content/work";

function SectionHeading({ n, children }: { n: string; children: string }) {
  return (
    <div className="mb-8 flex items-baseline gap-4">
      <span className="meta text-fg-muted">{n}</span>
      <h2 className="text-heading">{children}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <div className="mx-auto max-w-page px-gutter lg:grid lg:grid-cols-[13rem_1fr] lg:gap-x-16">
        <aside className="py-12 lg:py-section">
          <div className="lg:sticky lg:top-12">
            <IndexNav />
          </div>
        </aside>

        <main id="content" tabIndex={-1} className="pb-section outline-none lg:pt-section">
          <section id="work" className="scroll-mt-8">
            <SectionHeading n="01">Work</SectionHeading>
            <WorkList items={caseStudies} />
          </section>

          <section id="play" className="mt-section scroll-mt-8">
            <SectionHeading n="02">Play</SectionHeading>
            <p className="-mt-4 mb-8 max-w-measure text-fg-muted">
              [REPLACE: one line framing your AI side projects.]
            </p>
            <ExperimentList items={experiments} />
          </section>
        </main>
      </div>
    </>
  );
}
