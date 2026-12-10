import type { Metadata } from "next";
import { OneBit } from "@/components/onebit/OneBit";
import "./onebit.css";

export const metadata: Metadata = {
  title: "1-Bit",
  description: "Turn any photo into the kind of picture a 1984 Mac could draw.",
  openGraph: { title: "1-Bit", description: "Turn any photo into the kind of picture a 1984 Mac could draw.", images: ["/opengraph-image"] },
};

export default function OneBitPage() {
  return (
    <main id="content" tabIndex={-1} className="ob outline-none">
      <header className="ob-head">
        <p className="ob-meta">Design + code · 2026</p>
        <h1>1-Bit</h1>
        <p className="ob-lede">Turn any photo into the kind of picture a 1984 Mac could draw.</p>
      </header>

      <OneBit />

      <section className="ob-story">
        <h2>Why I made it</h2>
        <p>
          The first Mac screen could only show two things per pixel: on or off. No grey at all. And
          yet people looked at photographs on it. I wanted to know how.
        </p>
        <p>
          The answer is a trick Bill Atkinson wrote for MacPaint. Each pixel snaps to black or
          white, and whatever it got wrong gets shared with the six pixels around it. The odd part
          is that it only passes on three quarters of the mistake. The rest is thrown away, which
          is why bright skies stay clean and shadows stay solid instead of filling up with noise.
          That missing quarter is the whole look.
        </p>
        <h2>What I&rsquo;d add next</h2>
        <p>
          Other old patterns to compare side by side, like newspaper halftone and the ordered grid
          from early games. And a way to send the picture to a real thermal printer, because some
          things should end up on paper.
        </p>
      </section>
    </main>
  );
}
