"use client";

import { Manrope } from "next/font/google";
import { useEffect, useRef, useState } from "react";

// Housecall Pro sales tax cover. Two containers on the tinted set: the job
// window (customer on the left, line items and totals on the right), running
// off the bottom edge, and the HCP AI card floating over its left side. While
// in view it plays: the suggested question types into HCP AI, the job's tax
// line lights up, HCP AI answers with the four rates, ticks each one in turn,
// and the job's $19.50 turns green. Both containers are fixed in size and
// every step only fades, slides or draws, so nothing jumps. The cover loads on
// the finished answer; reduced motion stays there.

const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

// beats: 0 suggestion · 1 question types in · 2 sent, tax line in focus
// 3 thinking · 4 answer + rates · 5 checking each rate · 6 all four match · 7 fade out
const DUR = [1000, 1150, 520, 1000, 1050, 1500, 3600, 520];
const REST = 6;

const RATES = [
  { n: "California", r: "6.00%", v: "$12.00" },
  { n: "Contra Costa", r: "0.25%", v: "$0.50" },
  { n: "San Pablo", r: "0.50%", v: "$1.00" },
  { n: "BART district", r: "3.00%", v: "$6.00" },
];

const Q = "Why is the tax $19.50?";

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
    const t = setTimeout(() => setBeat((b) => (b + 1) % DUR.length), DUR[beat]);
    return () => clearTimeout(t);
  }, [playing, beat]);

  const on = (from: number, to = DUR.length - 1) => beat >= from && beat <= to;
  const cls = (base: string, ...mods: [string, boolean][]) =>
    [base, ...mods.filter(([, b]) => b).map(([m]) => m)].join(" ");
  const asking = beat <= 2;
  const matched = on(6);

  return (
    <div ref={ref} className="media tv" style={{ "--bg": bg } as React.CSSProperties}>
      <div className="stage">
        <div className={`tv-scene ${manrope.className}`} aria-hidden="true">
          {/* the job window */}
          <div className="tv-win">
            <div className="tv-bar">
              <span>
                Jobs <i>›</i> #10257
              </span>
              <span className="tv-ask">
                <Spark /> Ask HCP AI
              </span>
            </div>
            <div className="tv-body">
              <b className="tv-title">Job for Tom Fielding</b>
              <div className="tv-cols">
                <div className="tv-meta">
                  <small>Customer</small>
                  <span>Tom Fielding</span>
                  <small>Service address</small>
                  <span>2410 Shell Ave, San Pablo, CA</span>
                  <small>Scheduled</small>
                  <span>Mon, Jun 8 · 9:00 am</span>
                </div>
                <div className="tv-bill">
                  <div className="tv-items">
                    <div>
                      <span>
                        Carpet Cleaning<em>Taxable</em>
                      </span>
                      <span>$200.00</span>
                    </div>
                    <div>
                      <span>
                        Labor<em>Non-taxable</em>
                      </span>
                      <span>$50.00</span>
                    </div>
                  </div>
                  <div className="tv-tots">
                    <div>
                      <span>Subtotal</span>
                      <span>$250.00</span>
                    </div>
                    <div className={cls("tv-taxrow", ["focus", on(2, 5)], ["ok", matched])}>
                      <span>Tax</span>
                      <span className="tv-amt">
                        <Tick className="tv-amt-ck" />
                        $19.50
                      </span>
                    </div>
                    <div className="tv-total">
                      <span>Total</span>
                      <span>$269.50</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* the HCP AI card: one fixed box, two layers that hand over */}
          <div className={cls("tv-ai", ["think", beat === 3])}>
            <div className="tv-ai-h">
              <b>
                <Spark /> HCP AI
              </b>
              <small>Job #10257</small>
            </div>
            <div className={cls("tv-ai-b", ["out", beat === 7], ["reset", beat === 0])}>
              {/* ask: a suggestion, then it types into the box and sends */}
              <div className={cls("tv-layer tv-askl", ["gone", !asking])}>
                <span className={cls("tv-hint", ["gone", on(1)])}>Ask about this job’s tax</span>
                <span className={cls("tv-chip", ["gone", on(1)])}>
                  <Spark /> {Q}
                </span>
                <span className={cls("tv-input", ["typing", on(1)])}>
                  <span className="tv-typed">{Q}</span>
                  <span className="tv-ph">Ask HCP AI…</span>
                  <span className={cls("tv-send", ["press", beat === 2])}>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M6 10V2.5M2.8 5.6 6 2.4l3.2 3.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
              </div>

              {/* answer: the four rates behind the number, each checked */}
              <div className={cls("tv-layer tv-ansl", ["in", !asking])}>
                <span className={cls("tv-dots", ["in", beat === 3])}>
                  <i />
                  <i />
                  <i />
                </span>
                <p className={cls("tv-lead", ["in", on(4)])}>
                  <span className="m">9.75%</span> on the <span className="m">$200</span> that’s taxed
                </p>
                <div className="tv-rates">
                  {RATES.map((r, i) => (
                    <div
                      key={r.n}
                      className={cls("tv-r", ["in", on(4)], ["ck", on(5)])}
                      style={{ "--d": `${120 + i * 70}ms`, "--t": `${i * 300}ms` } as React.CSSProperties}
                    >
                      <span>{r.n}</span>
                      <span>{r.r}</span>
                      <b>
                        {r.v}
                        <Tick className="tv-ck" />
                      </b>
                    </div>
                  ))}
                  <div
                    className={cls("tv-r tv-sum", ["in", on(4)], ["ck", matched], ["ok", matched])}
                    style={{ "--d": "400ms", "--t": "0ms" } as React.CSSProperties}
                  >
                    <span>Combined</span>
                    <span>9.75%</span>
                    <b>
                      $19.50
                      <Tick className="tv-ck" />
                    </b>
                  </div>
                  <i className={cls("tv-scan", ["run", beat === 5])} />
                </div>
                <div className="tv-foot">
                  <small className={cls("tv-chk", ["in", beat === 5])}>
                    <i className="tv-spin" /> Checking against this job
                  </small>
                  <small className={cls("tv-ok", ["in", matched])}>
                    <Tick /> 4 of 4 numbers match
                  </small>
                </div>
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

function Tick({ className }: { className?: string }) {
  return (
    <svg className={className ? `tv-tk ${className}` : "tv-tk"} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
    </svg>
  );
}
