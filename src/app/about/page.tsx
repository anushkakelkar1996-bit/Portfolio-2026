import type { Metadata } from "next";
import Image from "next/image";
import { Emph } from "@/components/Emph";
import { SiteShell } from "@/components/SiteShell";
import { TopBar } from "@/components/TopBar";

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

// Headline, photos, story: three blocks, 64px apart, in a 1000px column.
export default function About() {
  return (
    <>
      <TopBar />
      <SiteShell current="/about">
        <div className="flex max-w-[62.5rem] flex-col gap-12 pt-6 lg:gap-16 lg:pt-16">
          <h1 className="max-w-[22ch] font-serif text-[2.25rem] leading-[1.18] tracking-[-0.01em]">
            <Emph text="[REPLACE: a playful first-person headline, with one _italic_ word]" />
          </h1>

          <ul className="grid grid-cols-2 gap-2 md:grid-cols-3">
            {photos.map((p, i) => (
              <li key={i}>
                <figure className="flex flex-col gap-2">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={800}
                    height={1000}
                    sizes="(min-width: 64rem) 20rem, (min-width: 48rem) 33vw, 50vw"
                    // The first row is on screen at load, so it loads right
                    // away; the rest wait until scrolled near.
                    loading={i < 3 ? "eager" : "lazy"}
                    className="aspect-square w-full bg-rule object-cover"
                  />
                  <figcaption className="meta text-fg-muted">{p.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <div className="reading flex max-w-[41rem] flex-col gap-7">
            <p>
              [REPLACE: two or three short paragraphs. Where you have worked, what
              you keep coming back to, what you are looking for next.]
            </p>
            <p className="text-fg-muted">
              [REPLACE: one specific, slightly personal detail only you would
              write.]
            </p>
          </div>
        </div>
      </SiteShell>
    </>
  );
}
