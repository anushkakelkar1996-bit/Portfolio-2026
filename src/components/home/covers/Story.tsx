"use client";

import { useEffect, useRef, useState } from "react";
import "./covers.css";

// Shared by the phone covers in the pair. Only one cover should move at a
// time, so these rest on a settled frame and play from the start while their
// card is hovered (on touch screens: while the card sits in the middle of the
// screen). The lead cover plays on its own whenever it's in view.

export function useStory(beats: number, tick: number, settled: number) {
  const [beat, setBeat] = useState(settled);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => {
      setBeat(0);
      setPlaying(true);
    };
    const stop = () => {
      setPlaying(false);
      setBeat(settled);
    };

    if (window.matchMedia("(hover: hover)").matches) {
      const card = el.closest(".card") ?? el;
      card.addEventListener("mouseenter", start);
      card.addEventListener("mouseleave", stop);
      return () => {
        card.removeEventListener("mouseenter", start);
        card.removeEventListener("mouseleave", stop);
      };
    }

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), {
      rootMargin: "-30% 0px -30% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [settled]);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setBeat((b) => (b + 1) % beats), beat === beats - 1 ? tick * 2 : tick);
    return () => clearTimeout(t);
  }, [playing, beat, beats, tick]);

  return [ref, beat] as const;
}

// A tinted frame with a scaled phone in it.
export function PhoneStage({
  bg,
  stageRef,
  children,
}: {
  bg: string;
  stageRef: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}) {
  return (
    <div ref={stageRef} className="media pcov" style={{ "--bg": bg } as React.CSSProperties}>
      <div className="stage">
        <div className="pcov-ph">{children}</div>
      </div>
    </div>
  );
}
