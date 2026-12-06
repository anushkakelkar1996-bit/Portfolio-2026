import type { Metadata } from "next";
import { Book, type Word } from "@/components/nwfi/Book";
import { Hero } from "@/components/nwfi/Hero";
import words from "@/content/no-word-for-it/words.json";
import "./book.css";
import "./hero.css";

export const metadata: Metadata = {
  title: "No Word For It",
  description: "Fifty words with no English equivalent, each spoken in its own language by one voice.",
};

export default function NoWordForIt() {
  return (
    <main id="content">
      <Hero />
      <div id="book">
        <Book words={words as Word[]} />
      </div>
    </main>
  );
}
