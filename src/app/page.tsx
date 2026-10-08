import { Intro } from "@/components/Intro";
import { TileGrid } from "@/components/Tile";
import { playTiles, workTiles } from "@/lib/tiles";

function Label({ children }: { children: string }) {
  return (
    <h2 data-reveal className="mb-5 px-1 text-caption text-fg-muted">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-page px-gutter">
      <Intro />
      <main id="content" tabIndex={-1} className="outline-none">
        <section aria-label="Selected work">
          <Label>Selected work</Label>
          <TileGrid items={workTiles} />
        </section>
        <section aria-label="Play" className="mt-section">
          <Label>Play</Label>
          <TileGrid items={playTiles} />
        </section>
      </main>
    </div>
  );
}
