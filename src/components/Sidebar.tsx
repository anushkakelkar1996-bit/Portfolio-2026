import { site } from "@/lib/site";
import { Emph } from "./Emph";
import { IndexNav } from "./IndexNav";

// Name, role, positioning, then the numbered index. Sticky beside the
// work on desktop, stacked above it on phones.
export function Sidebar() {
  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-[2.25rem] leading-[1.05] font-light tracking-[-0.01em]">
          {site.name}
        </h1>
        <p className="meta mt-3 text-fg-muted">{site.role}</p>
        <p className="mt-4 max-w-[24rem] text-fg-muted">
          <Emph text={site.positioning} />
        </p>
      </div>
      <div className="border-t border-rule pt-8">
        <IndexNav />
      </div>
    </div>
  );
}
