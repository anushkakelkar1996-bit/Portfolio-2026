import { site } from "@/lib/site";
import { Emph } from "./Emph";
import { IndexNav } from "./IndexNav";
import { LifecycleIcon } from "./Lifecycle";

// Name, role, positioning, then the five poppy silhouettes standing on a
// hairline, then the numbered index. Sticky beside the content on desktop,
// stacked above it on phones.
export function Sidebar({ current }: { current: string }) {
  // The name is the page heading on Home only; other pages have their own.
  const Name = current === "/" ? "h1" : "p";
  return (
    <div className="flex flex-col gap-6">
      <div>
        <Name className="mb-2 font-serif text-[2.125rem] leading-[1.05] font-light tracking-[-0.01em]">
          {site.name}
        </Name>
        <p className="mb-3 text-[0.875rem] text-fg-muted">{site.role}</p>
        <p className="max-w-[24rem] text-[0.84375rem] font-light text-fg-muted">
          <Emph text={site.positioning} />
        </p>
      </div>

      {/* The life cycle, bud to dispersal, growing out of the rule */}
      <div aria-hidden="true" className="flex items-end justify-center gap-2 border-b border-rule pt-4 text-sage">
        {[0, 1, 2, 3, 4].map((stage) => (
          <LifecycleIcon key={stage} stage={stage} className="-mb-px" />
        ))}
      </div>

      <IndexNav current={current} />
    </div>
  );
}
