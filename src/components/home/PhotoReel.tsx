"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { reel } from "@/content/home";

// A photo reel disc for About, after the old stereo-viewer reels. It spins
// in once when it scrolls into view. Hover and it clicks round a frame at a
// time like the viewer's lever; let go and it finishes the turn so the label
// rests upright. Click to step it on yourself. Reduced motion: it just sits.

const N = reel.length;
const STEP = 360 / N;
const HOLD = 1100; // ms between frames while hovered

export function PhotoReel() {
  const [rot, setRot] = useState(-140);
  const [hover, setHover] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Spin in the first time it's seen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setRot(0), 0);
      return () => clearTimeout(t);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setRot(0);
        io.disconnect();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Click round while hovered; finish the turn when let go.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!hover) {
      const t = setTimeout(() => setRot((r) => Math.ceil(r / 360 - 0.001) * 360), 0);
      return () => clearTimeout(t);
    }
    const first = setTimeout(() => setRot((r) => r + STEP), 120);
    const loop = setInterval(() => setRot((r) => r + STEP), HOLD);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
    };
  }, [hover]);

  // The frame sitting in the viewing slot at the top.
  const up = (((N - Math.round(rot / STEP)) % N) + N) % N;

  return (
    <div
      ref={ref}
      className="preel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => setRot((r) => r + STEP)}
      role="img"
      aria-label="A reel of photos from off the clock"
    >
      <div className={`preel-disc${hover ? " live" : ""}`} style={{ transform: `rotate(${rot}deg)` }}>
        {reel.map((f, i) => (
          <span key={i} className="preel-arm" style={{ transform: `rotate(${i * STEP}deg)` }}>
            <span className={`preel-frame${i === up ? " up" : ""}`} style={{ background: f.tint }}>
              {f.src && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={f.src} alt={f.alt} loading="lazy" style={f.pos ? { objectPosition: f.pos } : undefined} />
              )}
            </span>
          </span>
        ))}
        {reel.map((_, i) => (
          <span key={`n${i}`} className="preel-arm" style={{ transform: `rotate(${(i + 0.5) * STEP}deg)` }}>
            <i className="preel-notch" />
            {(N < 8 || i % 2 === 0) && <b className="preel-num">{N < 8 ? i + 1 : i / 2 + 1}</b>}
          </span>
        ))}
        <span className="preel-arrow" />
        <span className="preel-arrow down" />

        <div className="preel-label">
          <span className="preel-k">Off the clock</span>
          <span className="preel-name">{site.name}</span>
          <span className="preel-hole" />
          <span className="preel-k">{N} frames</span>
        </div>
      </div>
    </div>
  );
}
