"use client";

import { useEffect, useRef, useState } from "react";

// The Housecall Pro cover: one coded estimate screen that plays the story.
// The AI drafts the price line by line, flags the unusual line, the owner
// trims it, sends it for approval, and it gets paid. Plays only on screen;
// with reduced motion it shows the flagged state and the steps are clickable.

const TICK = 850; // ms per beat
const BEATS = 16;

// Each step starts on a beat; the caption and progress bar follow it.
const STEPS = [
  { label: "AI drafts the price", at: 0 },
  { label: "Unusual lines get flagged", at: 6 },
  { label: "Sent for approval", at: 10 },
  { label: "Paid", at: 13 },
];

const money = (n: number) => "$" + n.toLocaleString("en-US");

export function HcpCover({ bg }: { bg: string }) {
  const [beat, setBeat] = useState(7); // settled, flagged state before playing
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
    const t = setTimeout(() => setBeat((b) => (b + 1) % BEATS), beat === BEATS - 1 ? TICK * 2 : TICK);
    return () => clearTimeout(t);
  }, [playing, beat]);

  const step = STEPS.reduce((s, x, n) => (beat >= x.at ? n : s), 0);
  const go = (n: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBeat(STEPS[n].at);
  };

  const shown = Math.min(4, Math.max(0, beat)); // rows drafted so far
  const drafting = beat < 5;
  const flagged = beat >= 6 && beat < 9;
  const pressTrim = beat === 8;
  const trimmed = beat >= 9;
  const pressSend = beat === 10;
  const sent = beat >= 11;
  const paid = beat >= 13;

  const hrs = trimmed ? 3 : 3.5;
  const rows: [string, number, boolean?][] = [
    ["Water heater, 50 gal", 1180],
    [`Labor, ${hrs} hr`, hrs * 120, true],
    ["Permit", 75],
    ["Haul away", 140],
  ];
  const total = rows.slice(0, shown).reduce((s, r) => s + r[1], 0);

  return (
    <div ref={ref} className="media reel hc" style={{ "--bg": bg } as React.CSSProperties}>
      <div className="stage">
        <div className="win" aria-hidden="true">
          <div className="wbar">
            <i />
            <i />
            <i />
            <span className="hc-wt">Estimate #2041 · Ortiz residence</span>
          </div>
          <div className="hc-sc">
            <div className="hc-hd">
              <span className={`hc-spark${drafting ? " on" : ""}`}>✦</span>
              <b>{drafting ? "Drafting a price" : "Estimate draft"}</b>
              <span className="hc-src">{drafting ? "From 12 similar jobs" : "Ready to review"}</span>
            </div>

            <div className="hc-rows">
              {rows.map(([label, amt, flag], n) => (
                <div
                  key={n}
                  className={`hc-row${n < shown ? " in" : ""}${flag && flagged ? " flag" : ""}${flag && trimmed && !sent ? " ok" : ""}`}
                >
                  <span>{label}</span>
                  <span className="hc-amt">{money(amt)}</span>
                </div>
              ))}
              <div className={`hc-row tot${shown === 4 ? " in" : ""}`}>
                <span>Total</span>
                <span className="hc-amt">{money(total)}</span>
              </div>
            </div>

            <div className="hc-foot">
              <div className={`hc-note${flagged ? " in" : ""}`}>
                <span>Labor is 30 min over your average.</span>
                <span className="hc-btns">
                  <span className="hc-b">Keep</span>
                  <span className={`hc-b dark${pressTrim ? " press" : ""}`}>Trim to 3 hr</span>
                </span>
              </div>
              <div className={`hc-note send${trimmed && !sent ? " in" : ""}`}>
                <span className="hc-ok">✓ Trimmed to your 3 hr average</span>
                <span className={`hc-b dark${pressSend ? " press" : ""}`}>Send for approval</span>
              </div>
              <div className={`hc-note sent${sent && !paid ? " in" : ""}`}>
                <span className="hc-av">MO</span>
                <span>
                  Sent to Maria Ortiz
                  <small>Card, bank or pay later</small>
                </span>
                <span className="hc-dots">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </div>

            <div className={`hc-paid${paid ? " in" : ""}`}>
              <span className="hc-check">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 10.5l3.2 3.2L15 7" />
                </svg>
              </span>
              <b>{money(1755)} paid</b>
              <span>Paid by card · deposits tomorrow</span>
            </div>
          </div>
        </div>

        <div className="rprog" role="tablist" aria-label="Product story">
          {STEPS.map((s, n) => (
            <button
              key={s.label}
              type="button"
              role="tab"
              aria-selected={n === step}
              aria-label={s.label}
              className={n === step ? "on" : n < step ? "done" : undefined}
              onClick={go(n)}
            >
              <span />
            </button>
          ))}
        </div>
        <p className="rcap" aria-live="polite">
          {STEPS[step].label}
        </p>
      </div>
    </div>
  );
}
