"use client";

import { useEffect, useState } from "react";
import { LifecycleIcon } from "./Lifecycle";

type Step = { id: string; label: string };

// The sticky row of five silhouettes. "use client" because it watches the
// scroll position, which only exists in the browser.
//
// steps: the five cycle sections. tailId: the reflection section that
// follows the cycle; reaching it marks all five complete.
export function CaseProgress({ steps, tailId }: { steps: Step[]; tailId: string }) {
  // -1 = above the first section. steps.length = in the tail section.
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const ids = [...steps.map((s) => s.id), tailId];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    // A section is "current" once its top crosses a line 35% down the
    // viewport. Recompute on every intersection change.
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = -1;
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };

    const observer = new IntersectionObserver(update, {
      rootMargin: "0px 0px -65% 0px",
      threshold: [0, 1],
    });
    els.forEach((el) => observer.observe(el));
    update();
    return () => observer.disconnect();
  }, [steps, tailId]);

  const label =
    active < 0
      ? "Begin"
      : active >= steps.length
        ? "Complete"
        : `${String(active + 1).padStart(2, "0")} ${steps[active].label}`;

  const visible = active >= 0;

  // A floating pill at the bottom of the screen. Fades up once reading
  // starts; each silhouette jumps to its section.
  return (
    <nav
      aria-label="Case study progress"
      className={`fixed bottom-5 left-1/2 z-20 -translate-x-1/2 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${
        visible ? "" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <div className="flex items-center gap-2 rounded-full bg-raised/90 py-1 pr-4 pl-1.5 shadow-(--shadow-pill) backdrop-blur-md">
        <ol className="flex">
          {steps.map((step, i) => {
            const state = i === active ? "current" : i < active ? "done" : "todo";
            return (
              <li key={step.id}>
                <a
                  href={`#${step.id}`}
                  tabIndex={visible ? undefined : -1}
                  aria-current={state === "current" ? "step" : undefined}
                  className={`block rounded-full px-1.5 py-1 transition-[color,translate] duration-(--dur-ui) hover:-translate-y-0.5 hover:text-accent motion-reduce:transition-none ${
                    state === "current"
                      ? "text-accent"
                      : state === "done"
                        ? "text-sage"
                        : "text-fg/20"
                  }`}
                >
                  <LifecycleIcon stage={i} />
                  <span className="sr-only">
                    {String(i + 1).padStart(2, "0")} {step.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
        <p className="meta min-w-[11ch] text-fg-muted">{label}</p>
      </div>
    </nav>
  );
}
