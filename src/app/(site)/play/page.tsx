import type { Metadata } from "next";
import { Canvas } from "@/components/play/Canvas";
import "../../home.css";
import "./play.css";

export const metadata: Metadata = { title: "Playground" };

// The Playground: side projects on a dotted canvas, each with a short
// write-up. Content lives in src/content/play.ts. Wrapped in .home so the
// project mockups keep the homepage's styles.
export default function Play() {
  return (
    <main id="content" tabIndex={-1} className="home play outline-none">
      <Canvas />
    </main>
  );
}
