import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowInternal } from "@/components/Arrows";
import { CaseProgress } from "@/components/CaseProgress";
import { Emph } from "@/components/Emph";
import { LifecycleIcon } from "@/components/Lifecycle";
import { SubpageHeader } from "@/components/SubpageHeader";
import type { Block, CaseStudy } from "@/content/types";
import { caseStudies, getCaseStudy } from "@/content/work";

// Build one static page per case study. Any other slug is a 404.
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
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
    <figure className="py-4">
      {/* Placeholder until real images arrive: swap for next/image */}
      <div
        role="img"
        aria-label={block.alt}
        className={`meta flex items-end bg-rule p-3 text-fg ${aspect}`}
      >
        Image
      </div>
      <figcaption className="meta mt-2 text-fg-muted">{block.caption}</figcaption>
    </figure>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const steps = ORDER.slice(0, 5).map((id) => ({ id, label: study.sections[id].title }));

  return (
    <>
      <SubpageHeader />
      <main id="content" tabIndex={-1} className="reading outline-none">
        <header className="mx-auto max-w-page px-gutter pt-section pb-12">
          <p className="meta flex flex-wrap gap-x-5 gap-y-1 text-fg-muted">
            <span>Case {study.number}</span>
            <span>{study.years}</span>
            <span>{readMinutes(study)} min read</span>
          </p>
          <h1 className="text-display mt-6 font-light">
            <Emph text={study.title} />
          </h1>
          <p className="text-lede mt-6 max-w-[36rem] text-fg-muted">{study.summary}</p>
          <dl className="mt-10 flex max-w-[36rem] flex-wrap gap-x-10 gap-y-4">
            {study.meta.map((m) => (
              <div key={m.label}>
                <dt className="meta text-fg-muted">{m.label}</dt>
                <dd className="mt-1 text-small">{m.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <CaseProgress steps={steps} tailId="differently" />

        <div className="mx-auto max-w-page px-gutter">
          {ORDER.map((key, i) => {
            const section = study.sections[key];
            return (
              <section
                key={key}
                id={key}
                aria-labelledby={`${key}-title`}
                className="scroll-mt-[calc(var(--bar-h)+3.5rem)] border-b border-rule py-12 last:border-b-0 md:grid md:grid-cols-[13rem_1fr] md:gap-x-16 md:py-16"
              >
                <div className="mb-4 flex items-center gap-3 text-fg-muted md:mb-0 md:items-start">
                  <span className="meta">{String(i + 1).padStart(2, "0")}</span>
                  {i < 5 && <LifecycleIcon stage={i} className="text-sage" />}
                </div>
                <div className="max-w-measure">
                  <h2 id={`${key}-title`} className="text-heading mb-6">
                    {section.title}
                  </h2>
                  <div className="space-y-5">
                    {section.body.map((block, j) => (
                      <BlockView key={j} block={block} />
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <nav
          aria-label="Next case study"
          className="mx-auto max-w-page px-gutter pb-section"
        >
          <Link
            href={`/work/${next.slug}`}
            className="group block border-t border-rule pt-8 md:ml-[calc(13rem+4rem)]"
          >
            <span className="meta text-fg-muted">Next, case {next.number}</span>
            <span className="text-title mt-2 flex items-baseline gap-3 group-hover:text-accent">
              <Emph text={next.title} />
              <ArrowInternal />
            </span>
          </Link>
        </nav>
      </main>
    </>
  );
}
