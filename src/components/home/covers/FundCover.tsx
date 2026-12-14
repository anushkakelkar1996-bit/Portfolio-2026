"use client";

import { Manrope } from "next/font/google";
import { useEffect, useRef, useState } from "react";

// Housecall Pro funding cover: a crop of the shipped Business Financing page,
// with the same numbers as the case study. The offers land, HCP AI writes its
// summary, Fundbox is marked lowest cost, then the user asks HCP AI which
// offer costs less and gets the totals in dollars, with what it used.
// As the lead it plays whenever it's in view; reduced motion rests on the answer.

// Manrope is Housecall Pro's UI font; it's only used inside the product crop.
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

const TICK = 900;
const BEATS = 15;
const REST = 11; // the answered state

const OFFERS = [
  { n: "Stripe Capital", d: "Loan · $110 per $1,000", amt: "$18,000", cost: "$1,980" },
  { n: "Pipe", d: "Advance · $100 per $1,000", amt: "$22,000", cost: "$2,200" },
  { n: "Fundbox", d: "Line of credit · $60 per $1,000", amt: "$15,000", cost: "$900", low: true },
];

// HCP AI's answer, cheapest first, bars to scale ($2,200 = full width).
const TOTALS = [
  { n: "Fundbox", v: "$900", w: 900 / 2200 },
  { n: "Stripe", v: "$1,980", w: 1980 / 2200 },
  { n: "Pipe", v: "$2,200", w: 1 },
];

const SUMMARY = "Fundbox has the lowest cost. Pipe has the most flexible payments.".split(" ");

export function FundCover({ bg }: { bg: string }) {
  const [beat, setBeat] = useState(REST);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setBeat(0);
          setPlaying(true);
        } else {
          setPlaying(false);
          setBeat(REST);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setBeat((b) => (b + 1) % BEATS), beat === BEATS - 1 ? TICK * 1.5 : TICK);
    return () => clearTimeout(t);
  }, [playing, beat]);

  // beats: 0 offers land · 1 summary loading · 2 summary writes · 3 lowest cost
  // 4 Ask HCP AI pressed · 5 panel opens · 6 question sent · 7 thinking
  // 8 answer · 9 totals · 10 source · 11-13 hold · 14 panel closes
  const on = (from: number, to = BEATS - 1) => beat >= from && beat <= to;
  const cls = (base: string, ...mods: [string, boolean][]) =>
    [base, ...mods.filter(([, b]) => b).map(([m]) => m)].join(" ");

  return (
    <div ref={ref} className="media fv" style={{ "--bg": bg } as React.CSSProperties}>
      <div className="stage">
        <div className={`fv-scene ${manrope.className}`} aria-hidden="true">
          {/* the Business Financing page */}
          <div className={cls("fv-page", ["dim", on(5, 13)])}>
            <div className="fv-top">
              <b>Business Financing</b>
              <span className={cls("fv-ask", ["press", beat === 4], ["on", on(5, 13)])}>
                <Spark /> Ask HCP AI
              </span>
            </div>
            <div className="fv-tabs">
              <span>Overview</span>
            </div>

            <div className={cls("fv-sum", ["in", true])}>
              <span className="fv-sum-h">
                <Spark /> HCP AI summary
                <small>Updated today, 9:12 AM</small>
              </span>
              <p className={cls("fv-sum-t", ["in", on(2)])}>
                {SUMMARY.map((w, i) => (
                  <span key={i} style={{ "--i": i } as React.CSSProperties}>
                    {w}{" "}
                  </span>
                ))}
              </p>
              <span className={cls("fv-skel", ["out", on(2)])}>
                <i />
                <i />
              </span>
            </div>

            <div className="fv-tbl">
              <div className="fv-tr fv-th">
                <span>Your offers</span>
                <span>Amount</span>
                <span>Total cost</span>
              </div>
              {OFFERS.map((o, i) => (
                <div
                  key={o.n}
                  className={cls("fv-tr", ["in", on(0)], ["low", !!o.low && on(3)])}
                  style={{ transitionDelay: on(0, 0) ? `${i * 110}ms` : "0ms" }}
                >
                  <span className="fv-name">
                    <b>
                      {o.n}
                      {o.low && <em className={cls("fv-badge", ["in", on(3)])}>Lowest cost</em>}
                    </b>
                    <small>{o.d}</small>
                  </span>
                  <span>{o.amt}</span>
                  <span className="fv-cost">{o.cost}</span>
                </div>
              ))}
            </div>
          </div>

          {/* the HCP AI panel */}
          <div className={cls("fv-ai", ["in", on(5, 13)])}>
            <div className="fv-ai-h">
              <b>
                <Spark /> HCP AI
              </b>
              <small>On: Business Financing</small>
            </div>
            <div className="fv-ai-b">
              <span className={cls("fv-hi", ["gone", on(6)])}>Ask about these offers.</span>
              <span className={cls("fv-chip", ["press", beat === 5], ["gone", on(6)])}>Which offer costs less for me?</span>
              <span className={cls("fv-q", ["in", on(6)])}>Which offer costs less for me?</span>
              <span className={cls("fv-dots", ["in", beat === 7])}>
                <i />
                <i />
                <i />
              </span>
              <div className={cls("fv-a", ["in", on(8)])}>
                <p>Fundbox costs least in total, but it&rsquo;s also the smallest offer.</p>
                <div className={cls("fv-bars", ["in", on(9)])}>
                  {TOTALS.map((t, i) => (
                    <div key={t.n} className="fv-bar" style={{ "--w": t.w, "--d": `${i * 120}ms` } as React.CSSProperties}>
                      <span>
                        {t.n}
                        <b>{t.v} total</b>
                      </span>
                      <i />
                    </div>
                  ))}
                </div>
                <small className={cls("fv-src", ["in", on(10)])}>Used: today&rsquo;s offers from Stripe, Pipe and Fundbox.</small>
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
    <svg className="fv-spark" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M6 0.5c.4 2.9 1.6 4.6 5.5 5.5-3.9.9-5.1 2.6-5.5 5.5C5.6 8.6 4.4 6.9.5 6 4.4 5.1 5.6 3.4 6 .5Z" fill="currentColor" />
    </svg>
  );
}
