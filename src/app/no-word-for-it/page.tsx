import type { Metadata } from "next";
import { EB_Garamond, Hanken_Grotesk } from "next/font/google";
import { Book, type Word } from "@/components/nwfi/Book";
import { Hero } from "@/components/nwfi/Hero";
import words from "@/content/no-word-for-it/words.json";
import "./book.css";
import "./hero.css";

export const metadata: Metadata = {
  title: "No Word For It",
  description: "Fifty words English doesn't have, voiced in their own languages. My experiment with unfamiliar words and voice AI.",
  openGraph: { title: "No Word For It", description: "Fifty words English doesn't have, voiced in their own languages. My experiment with unfamiliar words and voice AI.", images: ["/opengraph-image"] },
};

// The book's own type, loaded only on this page. EB Garamond is a revival of
// a sixteenth-century book face, so the pages read as typeset; Hanken
// Grotesk is a warm grotesk for the small labels and controls.
const serif = EB_Garamond({
  subsets: ["latin", "latin-ext", "greek", "cyrillic", "vietnamese"],
  style: ["normal", "italic"],
  variable: "--nw-serif",
  display: "swap",
});
const sans = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--nw-sans",
  display: "swap",
});

export default function NoWordForIt() {
  return (
    <main id="content" className={`${serif.variable} ${sans.variable}`}>
      <Hero />
      <div id="book">
        <Book words={words as Word[]} />
      </div>
      <section className="nw-story">
        <h2>Why this book exists</h2>
        <p>
          I have always lived in between the literary and the visual. I love words, and I love
          making art. After I moved countries, I started noticing how differently every culture
          looks at feelings, and how every language keeps words for emotions that exist nowhere
          else.
        </p>
        <p>
          So I built a small experiment with voice AI: a book of fifty of those words, each one
          spoken out loud in its own language, the way it deserves to be heard.
        </p>
        <p>
          <a href="/play">How I built it, over in the Playground</a>
        </p>
      </section>
    </main>
  );
}
