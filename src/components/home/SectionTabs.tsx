"use client";

import { useEffect, useState } from "react";

const TABS = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
] as const;

type TabId = (typeof TABS)[number]["id"];

// Work / Projects / About, pinned to the top right of the main column.
// The highlight follows whichever section sits in the middle of the screen.
export function SectionTabs() {
  const [active, setActive] = useState<TabId>("work");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id as TabId)),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    TABS.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (id: TabId) => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="topnav">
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
