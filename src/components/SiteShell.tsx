import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";

// The frame every main page shares: sticky sidebar on the left, content on
// the right, 32px apart. Stacks on phones.
export function SiteShell({ current, children }: { current: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-page px-gutter pt-5 lg:grid lg:grid-cols-[var(--sidebar-w)_minmax(0,1fr)] lg:gap-x-(--col-gap)">
      <aside className="mb-14 lg:mb-0">
        <div className="lg:sticky lg:top-[calc(var(--bar-h)+0.75rem)]">
          <Sidebar current={current} />
        </div>
      </aside>
      <main id="content" tabIndex={-1} className="min-w-0 outline-none">
        {children}
      </main>
    </div>
  );
}
