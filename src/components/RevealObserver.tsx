"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

// Fades [data-reveal] elements up as they scroll into view. Mounted once in
// the layout; re-runs on every page change. Elements already on screen are
// shown immediately, so only content below the fold animates.
export function RevealObserver() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal='in'])")];

    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.dataset.reveal = "in";
    });
    document.documentElement.classList.add("js-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "in";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.filter((el) => el.dataset.reveal !== "in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
