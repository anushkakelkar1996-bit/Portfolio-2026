import type { Metadata } from "next";
import Image from "next/image";
import { Emph } from "@/components/Emph";
import { SubpageHeader } from "@/components/SubpageHeader";

export const metadata: Metadata = { title: "About" };

// [REPLACE: each src with a real photo in /public, and write the caption.]
const photos = [
  { src: "/placeholders/about-1.png", alt: "Placeholder photo", caption: "[REPLACE: caption]" },
  { src: "/placeholders/about-2.png", alt: "Placeholder photo", caption: "[REPLACE: caption]" },
  { src: "/placeholders/about-3.png", alt: "Placeholder photo", caption: "[REPLACE: caption]" },
  { src: "/placeholders/about-4.png", alt: "Placeholder photo", caption: "[REPLACE: caption]" },
  { src: "/placeholders/about-5.png", alt: "Placeholder photo", caption: "[REPLACE: caption]" },
  { src: "/placeholders/about-6.png", alt: "Placeholder photo", caption: "[REPLACE: caption]" },
];

export default function About() {
  return (
    <>
      <SubpageHeader />
      <main
        id="content"
        tabIndex={-1}
        className="reading mx-auto max-w-page px-gutter py-section outline-none"
      >
        <p className="meta mb-6 text-fg-muted">03 About</p>
        <h1 className="text-heading max-w-[22ch] md:text-[3.25rem] md:leading-[1.05]">
          <Emph text="[REPLACE: a playful first-person headline, with one _italic_ word]" />
        </h1>

        <div className="mt-10 max-w-measure space-y-5">
          <p>
            [REPLACE: two or three short paragraphs. Where you have worked, what
            you keep coming back to, what you are looking for next.]
          </p>
          <p className="text-fg-muted">
            [REPLACE: one specific, slightly personal detail only you would
            write.]
          </p>
        </div>

        <ul className="mt-section grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5">
          {photos.map((p, i) => (
            <li key={i}>
              <figure>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={800}
                  height={1000}
                  sizes="(min-width: 76rem) 24rem, (min-width: 48rem) 33vw, 50vw"
                  className="aspect-[4/5] w-full bg-rule object-cover"
                />
                <figcaption className="meta mt-2 text-fg-muted">
                  {p.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
