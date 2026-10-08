import type { Metadata } from "next";
import { CardGrid } from "@/components/CardGrid";
import { SiteShell } from "@/components/SiteShell";
import { TopBar } from "@/components/TopBar";
import { playCards } from "@/lib/cards";

export const metadata: Metadata = { title: "Play" };

// Same shell as Home, no threshold. AI side projects and experiments.
export default function Play() {
  return (
    <>
      <TopBar />
      <SiteShell current="/play">
        <h1 className="mb-3.5 font-serif text-[1.75rem] leading-tight">Play</h1>
        <p className="mb-6 max-w-[46em] text-fg-muted">
          [REPLACE: one line framing your AI side projects.]
        </p>
        {/* Keeps the heading outline h1 > h2 > h3 for screen readers */}
        <h2 className="sr-only">Experiments</h2>
        <CardGrid items={playCards} />
      </SiteShell>
    </>
  );
}
