"use client";

import { useEffect, useState } from "react";
import { MiniMarble } from "./MiniMarble";

// Stamps from visitors: a small collection of postmarks from places people
// have read this from, beside a short note. Pointing at one straightens and
// lifts it, and its place and date surface beneath it. The last slot holds a
// marble: press it and the visitor's own postmark (from /api/where, the
// host's IP geolocation, read on our server only) is stamped into place.
// Postmarks are SVG: a double ring, the place set around it, the date in the
// middle, and a worn-ink filter so no two look freshly printed.

type Where = { city: string | null; region: string | null; country: string | null };
type Mark = { top: string; bottom: string; date: string; year: string; ink: string; kind: "ring" | "star" | "waves"; tilt: number };

const NAVY = "#2c4a7c";
const RED = "#9a3b3b";
const TEAL = "#2f7f7c";

// [Seed stamps: the first guests on the wall.]
const WALL: Mark[] = [
  { top: "New York", bottom: "N.Y.", date: "MAR 14", year: "2026", ink: NAVY, kind: "waves", tilt: -6 },
  { top: "San Francisco", bottom: "Calif.", date: "MAY 2", year: "2026", ink: RED, kind: "star", tilt: 5 },
  { top: "Seattle", bottom: "Wash.", date: "JUL 20", year: "2026", ink: NAVY, kind: "ring", tilt: -3 },
  { top: "Austin", bottom: "Texas", date: "SEP 9", year: "2026", ink: RED, kind: "ring", tilt: 8 },
  { top: "London", bottom: "England", date: "OCT 28", year: "2026", ink: NAVY, kind: "star", tilt: -9 },
];

function Postmark({ m, n }: { m: Mark; n: number }) {
  const wide = m.kind === "waves";
  const W = wide ? 228 : 140;
  const size = (s: string, max: number) => Math.max(8, Math.min(max, 122 / (s.length * 0.78)));
  const id = `pm${n}`;
  return (
    <svg className={`pm${wide ? " wide" : ""}`} viewBox={`0 0 ${W} 140`} width={W} height={140} style={{ color: m.ink, rotate: `${m.tilt}deg` }} aria-hidden="true">
      <defs>
        <filter id={`${id}f`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={n * 7 + 1} result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.2" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed={n * 11 + 3} result="blot" />
          <feColorMatrix in="blot" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.8 1.55" result="mask" />
          <feComposite in="rough" in2="mask" operator="in" />
        </filter>
        <path id={`${id}t`} d="M 22 70 A 48 48 0 0 1 118 70" />
        <path id={`${id}b`} d="M 14 70 A 56 56 0 0 0 126 70" />
      </defs>
      <g filter={`url(#${id}f)`} fill="currentColor" stroke="currentColor">
        <circle cx="70" cy="70" r="63" fill="none" strokeWidth="2.6" />
        <circle cx="70" cy="70" r="43" fill="none" strokeWidth="1.4" />
        <text stroke="none" fontSize={size(m.top, 14)} letterSpacing="1.2">
          <textPath href={`#${id}t`} startOffset="50%" textAnchor="middle">{m.top}</textPath>
        </text>
        <text stroke="none" fontSize={size(m.bottom, 12)} letterSpacing="1.4">
          <textPath href={`#${id}b`} startOffset="50%" textAnchor="middle">{m.bottom}</textPath>
        </text>
        {m.kind === "star" && (
          <g stroke="none" fontSize="11">
            <text x="13" y="74">★</text>
            <text x="116" y="74">★</text>
          </g>
        )}
        <line x1="40" y1="56" x2="100" y2="56" strokeWidth="1" />
        <text stroke="none" x="70" y="74" fontSize="15" textAnchor="middle" letterSpacing="0.5">{m.date}</text>
        <line x1="40" y1="84" x2="100" y2="84" strokeWidth="1" />
        <text stroke="none" x="70" y="100" fontSize="11" textAnchor="middle" letterSpacing="1.5">{m.year}</text>
        {wide &&
          [44, 60, 76, 92].map((y) => (
            <path key={y} fill="none" strokeWidth="2.2" strokeLinecap="round" d={`M 140 ${y} q 11 -6 22 0 t 22 0 t 22 0 t 22 0`} />
          ))}
      </g>
    </svg>
  );
}

export function GuestBook() {
  const [where, setWhere] = useState<Where | null>(null);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    fetch("/api/where")
      .then((r) => r.json())
      .then(setWhere)
      .catch(() => setWhere({ city: null, region: null, country: null }));
  }, []);

  let country: string | null = null;
  if (where?.country) {
    try {
      country = new Intl.DisplayNames(["en"], { type: "region" }).of(where.country) ?? where.country;
    } catch {
      country = where.country;
    }
  }
  const city = where?.city ?? null;
  const place = city ?? country;
  const today = new Date();
  const you: Mark = {
    top: place ?? "The internet",
    bottom: (where?.country === "US" ? where.region : country && city ? country : null) ?? "Somewhere",
    date: today.toLocaleDateString("en", { month: "short", day: "numeric" }).toUpperCase(),
    year: String(today.getFullYear()),
    ink: TEAL,
    kind: "ring",
    tilt: -4,
  };
  const label = (m: Mark) => `${m.top.replace(/\b\w/g, (c) => c.toUpperCase())} \u00b7 ${m.date.charAt(0)}${m.date.slice(1).toLowerCase()}`;

  return (
    <div className="st">
      <div className="st-copy">
        <p className="st-note">
          My favourite part of the internet has always been how small it makes this wild, vast world feel. Thank you for stopping by, leaving your
          stamp and spending your time with me, stranger.
        </p>
        <p className="st-sign">
          <MiniMarble index={1} turn={30} />
          Anushka
        </p>
      </div>
      <ul className="st-set">
        {WALL.map((m, i) => (
          <li key={m.top} className={`st-item${m.kind === "waves" ? " wide" : ""}`} style={{ "--t": `${m.tilt}deg` } as React.CSSProperties}>
            <Postmark m={m} n={i} />
            <span className="st-cap">{label(m)}</span>
          </li>
        ))}
        <li className={`st-item st-you${pressed ? " done" : ""}`} style={{ "--t": "-4deg" } as React.CSSProperties}>
          <button type="button" className="st-slot" onClick={() => setPressed(true)} disabled={pressed} aria-label={pressed ? `Your stamp, from ${you.top}` : "Leave your stamp"}>
            {pressed ? <Postmark m={you} n={WALL.length} /> : <MiniMarble index={0} className="st-ink" />}
          </button>
          <span className="st-cap">{pressed ? <>You, just now</> : <>Your stamp</>}</span>
        </li>
      </ul>
    </div>
  );
}
