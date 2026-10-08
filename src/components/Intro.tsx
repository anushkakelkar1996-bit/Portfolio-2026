import Link from "next/link";
import { site } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";
import { Emph } from "./Emph";

// Name, positioning, what you're doing now, two actions. Each line rises in
// on load, 70ms after the one before (--i sets the order).
export function Intro() {
  const line = (i: number) => ({ "--i": i }) as React.CSSProperties;
  return (
    <section className="max-w-[33rem] pt-16 pb-20 md:pt-24 md:pb-28">
      <h1 className="rise text-intro text-fg" style={line(0)}>
        {site.name}
      </h1>
      <p className="rise mt-5 text-intro text-fg-muted" style={line(1)}>
        <Emph text={site.positioning} />
      </p>
      <p className="rise mt-5 text-intro text-fg-muted" style={line(2)}>
        {site.currently}
      </p>
      <div className="rise mt-8 flex gap-2" style={line(3)}>
        <CopyEmail email={site.email} />
        <Link
          href="/about"
          className="inline-flex h-9 items-center rounded-full bg-tile px-4 text-ui text-fg transition-[background-color,transform] duration-(--dur-fast) hover:bg-tile-hover active:scale-[0.97] motion-reduce:transition-none"
        >
          About
        </Link>
      </div>
    </section>
  );
}
