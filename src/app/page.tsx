import { CardGrid } from "@/components/CardGrid";
import { SiteShell } from "@/components/SiteShell";
import { Threshold } from "@/components/Threshold";
import { TopBar } from "@/components/TopBar";
import { workCards } from "@/lib/cards";

export default function Home() {
  return (
    <>
      <TopBar />
      <Threshold />
      <SiteShell current="/">
        <section
          id="work"
          aria-labelledby="work-title"
          className="scroll-mt-[calc(var(--bar-h)+0.75rem)]"
        >
          <h2 id="work-title" className="sr-only">
            Work
          </h2>
          <CardGrid items={workCards} />
        </section>
      </SiteShell>
    </>
  );
}
