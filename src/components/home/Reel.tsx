"use client";

import { useEffect, useRef, useState } from "react";
import type { ReelScreen } from "@/content/home";

// An auto-playing reel of product screens in a window frame. Each screen is
// a real image or video when `src` is set; until then a placeholder sketch
// stands in. Plays only while on screen; with reduced motion it waits for a
// click on the progress bar instead.

const HOLD = 3200; // ms per screen

export function Reel({ screens, bg }: { screens: ReelScreen[]; bg: string }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setPlaying(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((n) => (n + 1) % screens.length), screens[i].hold ?? HOLD);
    return () => clearTimeout(t);
  }, [playing, i, screens]);

  const go = (n: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setI(n);
  };

  return (
    <div ref={ref} className="media reel" style={{ "--bg": bg } as React.CSSProperties}>
      <div className="stage">
        <div className="win">
          <div className="wbar" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="wscreens">
            {screens.map((s, n) => (
              <div key={s.label} className={`wscreen${n === i ? " on" : ""}`} aria-hidden={n !== i}>
                <Screen screen={s} index={n} active={n === i} />
              </div>
            ))}
          </div>
        </div>
        <div className="rprog" role="tablist" aria-label="Product screens">
          {screens.map((s, n) => (
            <button
              key={s.label}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={s.label}
              className={n === i ? (playing ? "on run" : "on") : n < i ? "done" : undefined}
              style={{ "--hold": `${s.hold ?? HOLD}ms` } as React.CSSProperties}
              onClick={go(n)}
            >
              <span />
            </button>
          ))}
        </div>
        <p className="rcap" aria-live="polite">
          {screens[i].label}
        </p>
      </div>
    </div>
  );
}

function Screen({ screen, index, active }: { screen: ReelScreen; index: number; active: boolean }) {
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (active) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else v.pause();
  }, [active]);

  if (screen.src?.match(/\.(mp4|webm|mov)$/)) {
    return <video ref={vid} src={screen.src} muted playsInline loop preload="metadata" />;
  }
  if (screen.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={screen.src} alt="" />;
  }
  const Sketch = SKETCHES[index % SKETCHES.length];
  return <Sketch />;
}

// ---- placeholder sketches, to be replaced with real screens ----

function Draft() {
  return (
    <div className="sk">
      <div className="skh">
        <span className="spark">✦</span>
        <b>Drafting a price</b>
      </div>
      <div className="sklines">
        <i style={{ width: "86%" }} />
        <i style={{ width: "64%" }} />
        <i style={{ width: "74%" }} />
        <i style={{ width: "48%" }} />
      </div>
      <div className="skchips">
        <span>Past jobs</span>
        <span>Your rates</span>
        <span>Parts</span>
      </div>
    </div>
  );
}

function Review() {
  const rows: [string, string, boolean?][] = [
    ["Materials", "$1,180"],
    ["Labor, 3.5 hr", "$420", true],
    ["Permit", "$75"],
    ["Disposal", "$140"],
  ];
  return (
    <div className="sk">
      <div className="skh">
        <b>Review</b>
        <span className="skm">4 items</span>
      </div>
      {rows.map(([a, b, flag]) => (
        <div key={a} className={`skrow${flag ? " flag" : ""}`}>
          <span>{a}</span>
          <span>{b}</span>
        </div>
      ))}
      <div className="sknote">Labor is 30 min over your average.</div>
    </div>
  );
}

function Send() {
  return (
    <div className="sk skc">
      <span className="skm">Total</span>
      <span className="skbig">$1,815</span>
      <span className="skm">Card, bank or pay later</span>
      <span className="skbtn">Send for approval</span>
    </div>
  );
}

function Paid() {
  return (
    <div className="sk skc">
      <span className="skok" aria-hidden="true">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 10.5l3.2 3.2L15 7" />
        </svg>
      </span>
      <span className="skbig">Paid</span>
      <span className="skm">$1,815 · deposited tomorrow</span>
    </div>
  );
}

const SKETCHES = [Draft, Review, Send, Paid];
