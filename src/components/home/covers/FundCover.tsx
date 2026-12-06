"use client";

import { useStory } from "./Story";

// Housecall Pro funding: @Money in the AI Team panel lays out three
// ways to cover a materials bill, the free option first. Same panel as the
// case study's job screen. Beats: 0 the ask, 1 deposit, 2 Fundbox, 3 Pipe,
// 4-5 settled.

const OPTS = [
  { t: "Request a 40% deposit", a: "$5,680", d: "No cost · usually paid within a day", first: true },
  { t: "Fundbox line of credit", a: "$6,100", d: "About $550 · fixed weekly · credit check" },
  { t: "Pipe", a: "$6,100", d: "$610 flat fee · paid back from sales" },
];

export function FundCover({ bg }: { bg: string }) {
  const [ref, beat] = useStory(6, 1100, 5);
  return (
    <div ref={ref} className="media pcov fcov" style={{ "--bg": bg } as React.CSSProperties}>
      <div className="stage">
        <div className="fc" aria-hidden="true">
          <div className="fc-hd">
            <b>AI Team</b>
            <small>5 members</small>
          </div>
          <div className="fc-who">
            <span className="fc-av">$</span>Money
          </div>
          <p className="fc-say">Job #2041 needs $6,100 in materials before Lena pays. 3 ways to cover it:</p>
          {OPTS.map((o, i) => (
            <div key={o.t} className={`fc-opt${o.first ? " first" : ""}${beat > i ? " in" : ""}`}>
              <span className="fc-row">
                <b>{o.t}</b>
                <b>{o.a}</b>
              </span>
              <small>{o.d}</small>
            </div>
          ))}
          <span className={`fc-sug${beat > 3 ? " in" : ""}`}>Send Lena a deposit request</span>
        </div>
      </div>
    </div>
  );
}
