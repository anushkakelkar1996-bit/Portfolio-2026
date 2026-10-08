import { site } from "@/lib/site";
import { Emph } from "./Emph";
import { IndexNav } from "./IndexNav";

// Name, role, positioning, a hairline, then the numbered index. Sticky
// beside the work on desktop, stacked above it on phones.
export function Sidebar() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="mb-2 font-serif text-[2.125rem] leading-[1.05] font-light tracking-[-0.01em]">
          {site.name}
        </h1>
        <p className="mb-3 text-[0.875rem] text-fg-muted">{site.role}</p>
        <p className="max-w-[24rem] text-[0.84375rem] font-light text-fg-muted">
          <Emph text={site.positioning} />
        </p>
      </div>
      <div className="border-t border-rule pt-6">
        <IndexNav />
      </div>
    </div>
  );
}
