"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import "./visuals.css";

// Product-looking stills for the HCP AI half of the case: built from the
// Housecall Pro tokens (Manrope, #0057ff, #f1f8fe bubbles, #f5f5f5 pills,
// hairline #e0e0e0), so they read as screens, not slide boxes.

const SPARK = "M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z";
const Ico = ({ d, c = "currentColor" }: { d: string; c?: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const CHECK = "M5 12.5l4.5 4.5L19 7.5";
const ARROW = "M5 12h13M13 6l6 6-6 6";
const CROSS = "M6.5 6.5l11 11M17.5 6.5l-11 11";

// reveal children one by one when scrolled into view
function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

function Panel({ children, ctx }: { children: ReactNode; ctx: string }) {
  return (
    <div className="hv-panel">
      <div className="hv-ph">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#0057ff" aria-hidden="true">
          <path d={SPARK} />
        </svg>
        <b>HCP AI</b>
        <span className="hv-pill">On: {ctx}</span>
      </div>
      {children}
    </div>
  );
}

// ---------- Why AI: the questions Pros asked, and what each answer needs ----------
const ASKS: { q: string; needs: string[] }[] = [
  { q: "What happens if I have a slow week?", needs: ["Last 8 weeks of card payments", "Each partner’s repayment terms"] },
  { q: "Why is Fundbox offering me less?", needs: ["Card sales, for Stripe and Pipe", "Bank account, for Fundbox"] },
  { q: "Do I even need this before payroll?", needs: ["Upcoming payroll", "Expected payouts", "Who owes them money"] },
];

export function AskWhy() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <figure className="hf-fig hf-tint hv-fig">
      <div ref={ref} className={`hv-stage${seen ? " seen" : ""}`}>
        <Panel ctx="Business Financing">
          <div className="hv-msgs">
            {ASKS.map((a, i) => (
              <div key={i} className="hv-turn" style={{ ["--i" as string]: i }}>
                <span className="hv-me">{a.q}</span>
                <div className="hv-needs">
                  <span className="hv-nl">Answer depends on</span>
                  <span className="hv-chips">
                    {a.needs.map((n) => (
                      <span key={n} className="hv-pill">
                        {n}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <figcaption className="hv-cap">From financing support tickets and the moderated test with 12 Pros. Every answer depends on the Pro’s own numbers.</figcaption>
    </figure>
  );
}

// ---------- What HCP AI is allowed to do: one permissions table ----------
const GROUPS: { k: "a" | "b" | "c"; title: string; note: string; icon: string; rows: string[] }[] = [
  { k: "a", title: "On its own", note: "Read-only. Nothing in the account changes.", icon: CHECK, rows: ["Explains each offer in plain words", "Compares total cost and payback", "Shows what it used for every answer", "Says when it’s unsure or out of date"] },
  { k: "b", title: "Only when the Pro taps", note: "The Pro starts it, and can undo it.", icon: ARROW, rows: ["Sends invoice reminders to customers", "Shows financing on a job", "Passes a note to the account owner", "Opens an offer on the partner’s site"] },
  { k: "c", title: "Never", note: "Blocked, even if the Pro asks.", icon: CROSS, rows: ["Applies, accepts or signs for the Pro", "Says which offer to take", "Writes a fee or amount on its own", "Shows terms to roles without access"] },
];

export function Permissions() {
  return (
    <div className="hv-tbl" role="table" aria-label="What HCP AI is allowed to do">
      {GROUPS.map((g) => (
        <div key={g.k} className={`hv-col hv-${g.k}`} role="rowgroup">
          <div className="hv-th" role="row">
            <b role="columnheader">{g.title}</b>
            <span>{g.note}</span>
          </div>
          {g.rows.map((r) => (
            <div key={r} className="hv-tr" role="row">
              <i>
                <Ico d={g.icon} />
              </i>
              <span role="cell">{r}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ---------- what HCP AI can say, and what stays with the Pro ----------
export function SayDecide() {
  return (
    <div className="hv-say">
      <Panel ctx="Business Financing">
        <div className="hv-msgs hv-tight">
          <span className="hv-lab">HCP AI can say</span>
          {["Fundbox costs the least, $900 in total.", "Pipe takes less in a slow week.", "I used today’s partner offers."].map((t) => (
            <span key={t} className="hv-ai">
              {t}
            </span>
          ))}
        </div>
      </Panel>
      <div className="hv-decide">
        <span className="hv-lab">The Pro decides</span>
        {["Which offer to take", "How much to draw", "Whether to apply at all"].map((t) => (
          <span key={t} className="hv-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#464e5a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />
            </svg>
            {t}
          </span>
        ))}
        <span className="hv-sm">HCP AI can explain these, but never chooses them.</span>
      </div>
    </div>
  );
}
