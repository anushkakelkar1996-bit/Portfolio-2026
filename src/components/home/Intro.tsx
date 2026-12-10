"use client";

import { useEffect, useRef, useState } from "react";
import { boot } from "@/lib/boot";
import { site } from "@/lib/site";

// The opening on the landing page. On white, the three marble colours bloom
// and swirl in the middle while a hairline draws across under the name and a
// counter runs to 100%. Then the colour opens out and the site comes in.
// Plays once per browser visit, kept short so reviewers reach the work fast.
// Reloads and returns from a case study skip it. Also skipped with reduced
// motion.

const START = 200; // ms before the count begins
const COUNT = 1250; // ms for 0 → 100
const LENGTH = 2100; // ms until the overlay is removed, matches home.css

const SEEN = "ak-intro-seen";

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function Intro() {
  // On a move inside the site the page has already hydrated once, so start
  // gone. On a fresh load this is false, matching the server render.
  const [gone, setGone] = useState(() => boot.hydrated);
  const num = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (gone) return;
    try {
      if (sessionStorage.getItem(SEEN)) {
        // Already hidden by the .intro-seen class; drop it from the tree.
        const t = setTimeout(() => setGone(true), 0);
        return () => clearTimeout(t);
      }
      sessionStorage.setItem(SEEN, "1");
    } catch {}
    let raf = 0;
    const t0 = performance.now() + START;
    const tick = (now: number) => {
      const p = ease(Math.min(1, Math.max(0, (now - t0) / COUNT)));
      if (num.current) num.current.textContent = String(Math.round(p * 100));
      if (line.current) line.current.style.transform = `scaleX(${p})`;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const t = setTimeout(() => setGone(true), LENGTH);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
    // Runs once on mount; `gone` only matters for that first decision.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <>
    {/* Runs during HTML parsing, before paint, so a repeat visit never flashes the overlay. */}
    <script dangerouslySetInnerHTML={{ __html: `try{sessionStorage.getItem("${SEEN}")&&document.documentElement.classList.add("intro-seen")}catch(e){}` }} />
    <div className="intro" aria-hidden="true">
      <div className="intro-glow">
        <div className="intro-swirl">
          <i className="g1" />
          <i className="g2" />
          <i className="g3" />
          <i className="g4" />
        </div>
      </div>

      <div className="intro-bar">
        <span className="intro-who">{site.name}</span>
        <span className="intro-role">{site.role}</span>
        <span ref={line} className="intro-line" />
      </div>

      <p className="intro-count">
        <span ref={num}>0</span>%
      </p>
    </div>
    </>
  );
}
