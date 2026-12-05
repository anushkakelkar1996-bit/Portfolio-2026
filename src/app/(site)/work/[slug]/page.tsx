import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Artifact } from "@/components/Artifact";
import { CaseProgress } from "@/components/CaseProgress";
import { Emph } from "@/components/Emph";
import { LifecycleIcon } from "@/components/Lifecycle";
import type { Block, CaseStudy } from "@/content/types";
import { caseStudies, getCaseStudy } from "@/content/work";

// Build one static page per case study. Any other slug is a 404.
export function generateStaticParams() {
  // GoFundMe has its own page at /work/gofundme.
  return caseStudies.filter((c) => c.slug !== "gofundme").map((c) => ({ slug: c.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  return study ? { title: study.title.replace(/_/g, ""), description: study.summary } : {};
}

// Order matters: the first five follow the life cycle, the sixth sits
// outside it.
const ORDER = ["setup", "problem", "constraints", "decisions", "outcome", "differently"] as const;

// Counted, not claimed: about 220 words a minute.
function readMinutes(study: CaseStudy) {
  const text = [
    study.summary,
    ...ORDER.flatMap((k) =>
      study.sections[k].body.map((b) => (b.type === "p" ? b.text : b.caption)),
    ),
  ].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 220));
}

function BlockView({ block }: { block: Block }) {
  if (block.type === "p") return <p>{block.text}</p>;
  const aspect =
    block.aspect === "square" ? "aspect-square" : block.aspect === "tall" ? "aspect-[4/5]" : "aspect-video";
  return (
    <figure data-reveal className="py-4 md:-mx-16">
      {/* Placeholder until real images arrive: swap for next/image */}
      <div
        role="img"
        aria-label={block.alt}
        className={`grid place-items-center rounded-(--radius-tile) bg-tile text-caption text-fg-muted ${aspect}`}
      >
        Image
      </div>
      <figcaption className="mt-3 px-1 text-caption text-fg-muted">{block.caption}</figcaption>
    </figure>
  );
}

const line = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const steps = ORDER.slice(0, 5).map((id) => ({ id, label: study.sections[id].title }));

  return (
    <>
      {/* Reading progress: a CSS scroll-driven animation, no JavaScript */}
      <div aria-hidden="true" className="read-progress fixed inset-x-0 top-0 z-40 h-0.5 origin-left scale-x-0 bg-accent motion-reduce:hidden" />

      <main id="content" tabIndex={-1} className="mx-auto max-w-page px-gutter outline-none">
        <header className="mx-auto max-w-measure pt-16 md:pt-24">
          <p className="rise meta flex flex-wrap gap-x-4 gap-y-1 text-fg-muted">
            <span>Case {study.number}</span>
            <span aria-hidden="true">·</span>
            <span>{study.years}</span>
            <span aria-hidden="true">·</span>
            <span>{readMinutes(study)} min read</span>
          </p>
          <h1 className="rise mt-5 text-display text-fg" style={line(1)}>
            <Emph text={study.title} />
          </h1>
          <p className="rise mt-5 text-intro text-fg-muted" style={line(2)}>
            {study.summary}
          </p>
        </header>

        {/* Hero: the project's artifact on a big tile */}
        <div
          className="rise group relative mt-12 aspect-[4/3] rounded-(--radius-tile) bg-tile md:aspect-[2/1]"
          style={line(3)}
        >
          <Artifact kind={study.artifact} tone={study.tone} wide />
        </div>

        <dl className="mx-auto mt-10 grid max-w-measure grid-cols-3 gap-4 border-t border-rule pt-6">
          {study.meta.map((m) => (
            <div key={m.label}>
              <dt className="text-caption text-fg-muted">{m.label}</dt>
              <dd className="mt-1 text-ui text-fg">{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="reading mx-auto max-w-measure">
          {ORDER.map((key, i) => {
            const section = study.sections[key];
            return (
              <section
                key={key}
                id={key}
                aria-labelledby={`${key}-title`}
                className="scroll-mt-24 pt-16 md:pt-20"
              >
                <div data-reveal className="mb-5 flex items-center gap-2.5 text-fg-muted">
                  <span className="meta">{String(i + 1).padStart(2, "0")}</span>
                  {i < 5 && <LifecycleIcon stage={i} className="text-sage" />}
                </div>
                <h2 id={`${key}-title`} data-reveal className="mb-5 text-heading text-fg">
                  {section.title}
                </h2>
                <div className="space-y-5 text-fg/85">
                  {section.body.map((block, j) => (
                    <BlockView key={j} block={block} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Next case: a full tile, so the end of one story invites the next */}
        <nav aria-label="Next case study" className="mt-section">
          <Link href={`/work/${next.slug}`} className="group block" data-reveal>
            <p className="mb-4 px-1 text-caption text-fg-muted">Next case</p>
            <div className="relative aspect-[4/3] rounded-(--radius-tile) bg-tile transition-colors duration-(--dur-slow) group-hover:bg-tile-hover md:aspect-[3/1]">
              <Artifact kind={next.artifact} tone={next.tone} wide />
            </div>
            <p className="mt-3.5 px-1 text-title text-fg">
              <Emph text={next.title} />
              <span className="text-fg-muted"> · <Emph text={next.tagline} /></span>
            </p>
          </Link>
        </nav>
      </main>

      <CaseProgress steps={steps} tailId="differently" />
    </>
  );
}
