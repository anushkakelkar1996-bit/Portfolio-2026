import type { Metadata } from "next";
import { TileGrid } from "@/components/Tile";
import { playTiles } from "@/lib/tiles";

export const metadata: Metadata = { title: "Play" };

export default function Play() {
  return (
    <main id="content" tabIndex={-1} className="mx-auto max-w-page px-gutter outline-none">
      <header className="max-w-[33rem] pt-16 pb-14 md:pt-24">
        <h1 className="rise text-intro text-fg">Play</h1>
        <p className="rise mt-5 text-intro text-fg-muted" style={{ "--i": 1 } as React.CSSProperties}>
          [REPLACE: one line framing your AI side projects.]
        </p>
      </header>
      <h2 className="sr-only">Experiments</h2>
      <TileGrid items={playTiles} />
    </main>
  );
}
