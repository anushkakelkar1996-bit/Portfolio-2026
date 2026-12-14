"use client";

import { Manrope } from "next/font/google";
import { useEffect, useRef, useState } from "react";

// Housecall Pro sales tax cover: a crop of a job's totals with the HCP AI
// panel beside it, mirrored from the financing cover. It loads finished (the
// checked answer), and while in view the conversation replays: the user asks
// why the tax is $19.50, HCP AI answers from the job's own numbers, each rate
// gets a tick, then "4 of 4 numbers match". Reduced motion rests on the answer.

const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

const TICK = 620;
const BEATS = 11;
const REST = 8; // the checked answer

const RATES = [
  { n: "California", r: "6.000%", v: "$12.00" },
  { n: "Contra Costa", r: "0.250%", v: "$0.50" },
  { n: "San Pablo", r: "0.500%", v: "$1.00" },
  { n: "BART district", r: "3.000%", v: "$6.00" },
];

const ANSWER = "Only the $200 carpet cleaning is taxed, so 9.75% applies to $200.".split(" ");

export function TaxCover({ bg }: { bg: string }) {
  const [beat, setBeat] = useState(REST);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setPlaying(e.isIntersecting);
        if (!e.isIntersecting) setBeat(REST);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setBeat((b) => (b + 1) % BEATS), beat === BEATS - 1 ? TICK * 1.6 : beat === 5 ? TICK * 1.4 : TICK);
    return () => clearTimeout(t);
  }, [playing, beat]);

  // beats: 0 suggestion · 1 pressed · 2 question sent · 3 thinking · 4 answer
  // 5 rates + ticks · 6 checking · 7 all four match · 8-10 hold
  const on = (from: number, to = BEATS - 1) => beat >= from && beat <= to;
  const cls = (base: string, ...mods: [string, boolean][]) =>
    [base, ...mods.filter(([, b]) => b).map(([m]) => m)].join(" ");

  return (
    <div ref={ref} className="media tv" style={{ "--bg": bg } as React.CSSProperties}>
      <div className="stage">
        <div className={`tv-scene ${manrope.className}`} aria-hidden="true">
          {/* the job's totals */}
          <div className="tv-page">
            <div className="tv-top">
              <span>
                <small>Jobs › #10257</small>
                <b>Job for Tom Fielding</b>
              </span>
              <span className="tv-ask">
                <Spark /> Ask HCP AI
              </span>
            </div>
            <div className="tv-items">
              <div><span>Carpet Cleaning</span><i>Taxable</i><span>$200.00</span></div>
              <div><span>Labor</span><i>Non-taxable</i><span>$50.00</span></div>
            </div>
            <div className="tv-tots">
              <div><span>Subtotal</span><span>$250.00</span></div>
              <div><span>Tax</span><span className="tv-amt">$19.50</span></div>
              <div className="tv-total"><span>Total</span><span>$269.50</span></div>
            </div>
          </div>

          {/* the HCP AI panel */}
          <div className={cls("tv-ai", ["think", on(3, 4)])}>
            <div className="tv-ai-h">
              <b>
                <Spark /> HCP AI
              </b>
              <small>On: Job #10257</small>
            </div>
            <div className="tv-ai-b">
              <span className={cls("tv-chip", ["press", beat === 1], ["gone", on(2)])}>Why is the tax $19.50?</span>
              <span className={cls("tv-q", ["in", on(2)])}>Why is the tax $19.50?</span>
              <span className={cls("tv-dots", ["in", beat === 3])}>
                <i />
                <i />
                <i />
              </span>
              <div className={cls("tv-a", ["in", on(4)])}>
                <p className={cls("tv-w", ["in", on(4)])}>
                  {ANSWER.map((w, i) => (
                    <span key={i} className={/[$%]/.test(w) ? "m" : undefined} style={{ "--i": i } as React.CSSProperties}>
                      {w}
                    </span>
                  ))}
                </p>
                <div className="tv-rates">
                  {RATES.map((r, i) => (
                    <div key={r.n} className={cls("tv-r", ["in", on(5)])} style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                      <span>{r.n}</span>
                      <span>{r.r}</span>
                      <b>
                        <Tick className={cls("tv-ck", ["in", on(5)])} style={{ "--t": `${200 + i * 140}ms` } as React.CSSProperties} />
                        {r.v}
                      </b>
                    </div>
                  ))}
                  <div className={cls("tv-r tv-sum", ["in", on(5)], ["ok", on(7)])} style={{ "--d": "360ms" } as React.CSSProperties}>
                    <span>Combined</span>
                    <span>9.750%</span>
                    <b>
                      <Tick className={cls("tv-ck", ["in", on(5)])} style={{ "--t": "760ms" } as React.CSSProperties} />
                      $19.50
                    </b>
                  </div>
                </div>
                <small className={cls("tv-chk", ["in", beat === 6])}>
                  <i className="tv-spin" /> Checking 4 numbers
                </small>
                <small className={cls("tv-ok", ["in", on(7)])}>
                  <Tick /> 4 of 4 numbers match this job
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Spark() {
  return (
    <svg className="tv-spark" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M6 0.5c.4 2.9 1.6 4.6 5.5 5.5-3.9.9-5.1 2.6-5.5 5.5C5.6 8.6 4.4 6.9.5 6 4.4 5.1 5.6 3.4 6 .5Z" fill="currentColor" />
    </svg>
  );
}

function Tick({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className ? `tv-tk ${className}` : "tv-tk"} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
