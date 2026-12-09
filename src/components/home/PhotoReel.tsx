"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { reel } from "@/content/home";

// A photo reel disc for About, after the old stereo-viewer reels. It spins
// in once when it scrolls into view. Hover and it clicks round a frame at a
// time like the viewer's lever; let go and it finishes the turn so the label
// rests upright. Click a photo to open it; the opened photo turns over to a
// short note on its back. Reduced motion: the disc just sits, and the photo
// swaps to its note without turning.

const N = reel.length;
const STEP = 360 / N;
const HOLD = 1100; // ms between frames while hovered

export function PhotoReel() {
  const [rot, setRot] = useState(-140);
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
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

  // Click round while hovered; finish the turn when let go or a photo opens.
  const live = hover && open === null;
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!live) {
      const t = setTimeout(() => setRot((r) => Math.ceil(r / 360 - 0.001) * 360), 0);
      return () => clearTimeout(t);
    }
    const first = setTimeout(() => setRot((r) => r + STEP), 120);
    const loop = setInterval(() => setRot((r) => r + STEP), HOLD);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
    };
  }, [live]);

  // The frame sitting in the viewing slot at the top.
  const up = (((N - Math.round(rot / STEP)) % N) + N) % N;

  return (
    <>
      <div ref={ref} className="preel" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div className={`preel-disc${live ? " live" : ""}`} style={{ transform: `rotate(${rot}deg)` }}>
          {reel.map((f, i) => (
            <span key={i} className="preel-arm" style={{ transform: `rotate(${i * STEP}deg)` }}>
              <button type="button" className={`preel-frame${i === up ? " up" : ""}`} style={{ background: f.tint }} onClick={() => setOpen(i)} aria-label={`Open photo: ${f.alt}`}>
                {f.src && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={f.src} alt="" loading="lazy" style={f.pos ? { objectPosition: f.pos } : undefined} />
                )}
              </button>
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
            <span className="preel-name">Off the clock</span>
            <span className="preel-hole" />
          </div>
        </div>
      </div>
      <p className="preel-hint">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 2h4v4M14 2l-5 5M6 14H2v-4M2 14l5-5" />
        </svg>
        Click a photo for the story behind it
      </p>
      {open !== null && <Photo i={open} onClose={() => setOpen(null)} onStep={(d) => setOpen((o) => (o === null ? o : (o + d + N) % N))} />}
    </>
  );
}

// The opened photo: a print you can turn over. Esc or the backdrop closes it,
// arrow keys move through the reel.
function Photo({ i, onClose, onStep }: { i: number; onClose: () => void; onStep: (d: number) => void }) {
  const f = reel[i];
  const [flip, setFlip] = useState(false);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setFlip(false), 0);
    return () => clearTimeout(t);
  }, [i]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    card.current?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    addEventListener("keydown", key);
    document.documentElement.classList.add("pv-open");
    return () => {
      removeEventListener("keydown", key);
      document.documentElement.classList.remove("pv-open");
      prev?.focus();
    };
  }, [onClose, onStep]);

  return createPortal(
    <div className="pv" role="dialog" aria-modal="true" aria-label={f.alt} onClick={onClose}>
      <div className="pv-wrap" onClick={(e) => e.stopPropagation()}>
        <div
          ref={card}
          role="button"
          tabIndex={0}
          className={`pv-card${flip ? " flip" : ""}`}
          style={f.ratio ? { aspectRatio: f.ratio, width: "min(480px, 86vw)" } : undefined}
          onClick={() => setFlip((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlip((v) => !v);
            }
          }}
          aria-label={flip ? "Turn back to the photo" : "Turn over for a note"}
        >
          <span className="pv-face pv-front" style={{ background: f.tint }}>
            {f.src && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={f.src} alt={f.alt} style={f.pos ? { objectPosition: f.pos } : undefined} />
            )}
            <span className="pv-corner" aria-hidden="true" />
          </span>
          <span className="pv-face pv-back">
            <span className="pv-num">
              {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
            </span>
            <span className="pv-note">{f.note}</span>
          </span>
        </div>
        <div className="pv-bar">
          <button type="button" onClick={() => onStep(-1)} aria-label="Previous photo">
            &larr;
          </button>
          <button type="button" onClick={onClose} aria-label="Close">
            Close
          </button>
          <button type="button" onClick={() => onStep(1)} aria-label="Next photo">
            &rarr;
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
