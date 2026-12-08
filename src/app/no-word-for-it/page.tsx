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
    </main>
  );
}
