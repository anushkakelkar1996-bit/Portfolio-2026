"use client";

import { useEffect, useRef, useState } from "react";
import "./covers.css";
import "./reel.css";

// A quiet camera for the phone covers. While a cover plays, the frame drifts
// slowly towards whatever is changing (never more than ~12% zoom), and the
// last beats show one small metric chip from the case. No cuts or cards.
//
// Like before, only one cover moves at a time: they rest on a settled frame
// and play while their card is hovered (on touch screens: while the card sits
// in the middle of the screen). Reduced motion keeps the settled frame.

export type Shot = {
  ms: number;
  beat?: number;
  // camera: focus point in % of the cover and zoom (keep zoom <= 1.12)
  cam?: [x: number, y: number, z: number];
  chip?: { big: string; small: string };
};

export function useReel(shots: Shot[], rest: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(-1);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setI(0);
    const stop = () => setI(-1);
    if (matchMedia("(hover: hover)").matches) {
      const card = el.closest(".card") ?? el;
      card.addEventListener("mouseenter", start);
      card.addEventListener("mouseleave", stop);
      return () => {
        card.removeEventListener("mouseenter", start);
        card.removeEventListener("mouseleave", stop);
      };
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: "-30% 0px -30% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (i < 0) return;
    const t = setTimeout(() => setI((n) => (n + 1) % shots.length), shots[i].ms);
    return () => clearTimeout(t);
  }, [i, shots]);

  let beat = rest;
  if (i >= 0) for (let k = 0; k <= i; k++) if (shots[k].beat !== undefined) beat = shots[k].beat!;
  return { ref, i, beat, playing: i >= 0 };
}

export function Reel({
  reel,
  shots,
  bg,
  className = "",
  children,
}: {
  reel: ReturnType<typeof useReel>;
  shots: Shot[];
  bg: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { ref, i, playing } = reel;
  const shot = playing ? shots[i] : null;
  const [x, y, z] = shot?.cam ?? [50, 50, 1];

  return (
    <div ref={ref} className={`media rl ${className}`} style={{ "--bg": bg } as React.CSSProperties}>
      <div className="rl-cam" style={{ transformOrigin: `${x}% ${y}%`, transform: `scale(${z})` }}>
        {children}
      </div>
      <span className={`rl-chip${shot?.chip ? " in" : ""}`} aria-hidden="true">
        {shot?.chip && (
          <>
            <b>{shot.chip.big}</b> {shot.chip.small}
          </>
        )}
      </span>
    </div>
  );
}
