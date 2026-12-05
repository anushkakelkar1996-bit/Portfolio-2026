"use client";

import { useEffect, useState } from "react";

type Tab = { id: string; label: string };

const HOME_TABS: Tab[] = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
];

// Section tabs pinned to the top right (Work / Projects / About on the
// homepage). The highlight follows whichever section sits mid-screen.
export function SectionTabs({ tabs = HOME_TABS, lead }: { tabs?: Tab[]; lead?: React.ReactNode }) {
  const TABS = tabs;
  const [active, setActive] = useState<string>(tabs[0].id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    TABS.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [TABS]);

  const go = (id: string) => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className={`topnav${lead ? " has-lead" : ""}`}>
      {lead}
      <nav className="tabs" aria-label="Sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={active === t.id ? "on" : undefined}
            aria-current={active === t.id ? "true" : undefined}
            onClick={() => go(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
