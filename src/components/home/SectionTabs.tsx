"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Tab = { id: string; label: string; also?: string[] };

const HOME_TABS: Tab[] = [
  { id: "work", label: "Work", also: ["earlier"] },
  { id: "projects", label: "Play" },
  { id: "about", label: "About" },
];

// Section tabs pinned to the top right (Work / Play / About on the
// homepage). The highlight follows whichever section sits mid-screen.
// One white pill springs between the tabs: it is measured off the active
// button and moved with transform + width, so it stretches as it travels
// and can reverse mid flight when the scroll changes its mind.
export function SectionTabs({ tabs = HOME_TABS, lead }: { tabs?: Tab[]; lead?: React.ReactNode }) {
  const TABS = tabs;
  const [active, setActive] = useState<string>(tabs[0].id);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const btnRefs = useRef(new Map<string, HTMLButtonElement>());

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const t = TABS.find((x) => x.id === en.target.id || x.also?.includes(en.target.id));
          if (t) setActive(t.id);
        }),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    TABS.flatMap((t) => [t.id, ...(t.also ?? [])]).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [TABS]);

  const measure = () => {
    const btn = btnRefs.current.get(active);
    if (!btn) return;
    setPill((prev) => {
      const next = { x: btn.offsetLeft, w: btn.offsetWidth };
      return prev && prev.x === next.x && prev.w === next.w ? prev : next;
    });
  };

  useLayoutEffect(measure, [active, TABS]);

  useEffect(() => {
    measure();
    const nav = navRef.current;
    const ro = nav ? new ResizeObserver(measure) : null;
    if (nav && ro) ro.observe(nav);
    document.fonts?.ready.then(measure).catch(() => {});
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const go = (id: string) => {
    setActive(id);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className={`topnav${lead ? " has-lead" : ""}`}>
      {lead}
      <nav className="tabs" aria-label="Sections" ref={navRef}>
        <span
          className="pill"
          aria-hidden="true"
          style={
            pill
              ? { transform: `translateX(${pill.x}px)`, width: pill.w, opacity: 1 }
              : { opacity: 0 }
          }
        />
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            ref={(el) => {
              if (el) btnRefs.current.set(t.id, el);
              else btnRefs.current.delete(t.id);
            }}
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
