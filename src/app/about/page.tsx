import type { Metadata } from "next";
import Image from "next/image";
import { Emph } from "@/components/Emph";

export const metadata: Metadata = { title: "About" };

// [REPLACE: each src with a real photo in /public, and write the caption.]
const photos = [
  { src: "/placeholders/about-1.png", alt: "Placeholder photo", caption: "[REPLACE: caption]", tilt: "-rotate-2" },
  { src: "/placeholders/about-2.png", alt: "Placeholder photo", caption: "[REPLACE: caption]", tilt: "rotate-1" },
  { src: "/placeholders/about-3.png", alt: "Placeholder photo", caption: "[REPLACE: caption]", tilt: "-rotate-1" },
];

const line = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function About() {
  return (
    <main id="content" tabIndex={-1} className="mx-auto max-w-page px-gutter outline-none">
      <header className="max-w-[36rem] pt-16 md:pt-24">
        <h1 className="rise text-display text-fg">
          <Emph text="[REPLACE: a playful first-person headline, with one _italic_ word]" />
        </h1>
      </header>

      {/* Three photos, slightly tilted like prints on a table. They
          straighten when you point at them. */}
      <ul className="rise mt-14 grid grid-cols-3 gap-3 md:gap-5" style={line(2)}>
        {photos.map((p, i) => (
          <li key={i}>
            <figure className="group">
              <div
                className={`overflow-hidden rounded-2xl bg-tile p-1.5 shadow-(--shadow-artifact) transition-[rotate,translate,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:rotate-0 hover:shadow-(--shadow-artifact-lift) motion-reduce:transition-none ${p.tilt}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={800}
                  height={1000}
                  sizes="(min-width: 58rem) 18rem, 33vw"
                  loading="eager"
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                />
              </div>
              <figcaption className="mt-3 px-1 text-caption text-fg-muted">{p.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div data-reveal className="reading mt-16 max-w-measure space-y-5 md:mt-20">
        <p>
          [REPLACE: two or three short paragraphs. Where you have worked, what
          you keep coming back to, what you are looking for next.]
        </p>
        <p className="text-fg-muted">
          [REPLACE: one specific, slightly personal detail only you would write.]
        </p>
      </div>
    </main>
  );
}
