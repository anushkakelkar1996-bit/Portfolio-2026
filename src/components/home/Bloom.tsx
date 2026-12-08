"use client";

import { useEffect, useRef, useState } from "react";

// Three glass marbles, each holding a soft painted flower close-up. All three
// share one colour mix (teal, aqua, blue-teal and leaf green) and only the
// balance shifts: teal-led, aqua-led, blue-led. The flowers turn slowly; the
// glass shine follows the cursor; hovering the set fans the marbles out.

type Petal = [x: number, y: number, rotate: number, scale: number, color: string, opacity?: number];

const PETAL = "M0 0 C8 -19 32 -18 42 0 C32 18 8 19 0 0Z";

const BLOOMS: { bg: string; petals: Petal[]; extra: React.ReactNode }[] = [
  {
    bg: "#e5efeb",
    petals: [
      [8, 80, -40, 1.6, "#8ea36d", 0.9],
      [70, 92, -100, 1.2, "#6f8a52", 0.8],
      [50, 52, -150, 1.25, "#6fb5ad"],
      [50, 52, -30, 1.25, "#2f8a8a"],
      [50, 52, -90, 1.1, "#bfe1da"],
      [50, 52, 200, 0.7, "#6aa7bf", 0.8],
    ],
    extra: <ellipse cx="54" cy="46" rx="5" ry="9" fill="#1f5f62" opacity=".5" transform="rotate(20 54 46)" />,
  },
  {
    bg: "#e8f2ee",
    petals: [
      [0, 30, 20, 1.5, "#a3b37f", 0.85],
      [96, 70, 170, 1.3, "#7f985e", 0.8],
      [52, 50, -120, 1.2, "#bfe1da"],
      [52, 50, 10, 1.1, "#6fb5ad"],
      [52, 50, 120, 1.05, "#eef7f4"],
      [30, 20, 40, 0.9, "#a9d0dc", 0.85],
    ],
    extra: <circle cx="52" cy="50" r="4" fill="#2f8a8a" opacity=".6" />,
  },
  {
    bg: "#e3eef0",
    petals: [
      [10, 10, 45, 1.4, "#8ea36d", 0.8],
      [48, 56, -70, 1.3, "#3f7fa0"],
      [48, 56, 30, 1.25, "#6aa7bf"],
      [48, 56, 150, 1.2, "#a9d0dc"],
      [48, 56, -170, 1.1, "#6fb5ad", 0.85],
    ],
    extra: (
      <>
        <ellipse cx="50" cy="56" rx="6" ry="4" fill="#24485a" opacity=".45" />
        <circle cx="47" cy="52" r="1.6" fill="#eef7f4" />
        <circle cx="53" cy="58" r="1.4" fill="#eef7f4" />
        <circle cx="55" cy="51" r="1.2" fill="#eef7f4" />
      </>
    ),
  },
];

// Case study pages repaint the marbles in that project's colors. Each tone
// maps the default flower colors to new ones, keeping the same shapes.
export type BloomTone = "gofundme";

const TONES: Record<BloomTone, { swap: Record<string, string>; center: string[] }> = {
  gofundme: {
    // Teal family to GoFundMe greens, blue-teal family to the lavender of the
    // monthly prompt. The colours are shared across marbles, so one map paints all three.
    swap: {
      "#e5efeb": "#e6efe0", "#e8f2ee": "#eef4ea", "#e3eef0": "#f3eefb",
      "#2f8a8a": "#2f7a3e", "#6fb5ad": "#7fbf8f", "#bfe1da": "#c9dfbf", "#eef7f4": "#f7faf4",
      "#3f7fa0": "#8f78c4", "#6aa7bf": "#b7a3e0", "#a9d0dc": "#d6c9f0",
    },
    center: ["#1f5a2c", "#e0a33b", "#5a4a8a"],
  },
};

function Marble({ index, tone }: { index: number; tone?: BloomTone }) {
  const ref = useRef<HTMLSpanElement>(null);
  const base = BLOOMS[index];
  const t = tone ? TONES[tone] : null;
  const paint = (c: string) => (t ? (t.swap[c] ?? c) : c);
  const b = {
    bg: paint(base.bg),
    petals: base.petals.map(([x, y, r, sc, c, o]) => [x, y, r, sc, paint(c), o] as Petal),
    extra: t ? <circle cx="51" cy="52" r="4" fill={t.center[index]} opacity=".6" /> : base.extra,
  };
  const id = `bloom-paint-${index}`;

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${(e.clientX - r.left) * 0.45 + 4}px`);
    el.style.setProperty("--gy", `${(e.clientY - r.top) * 0.45 + 3}px`);
  };
  const onLeave = () => {
    ref.current?.style.removeProperty("--gx");
    ref.current?.style.removeProperty("--gy");
  };

  return (
    <span ref={ref} className="marble" onPointerMove={onMove} onPointerLeave={onLeave}>
      <span className="mclip">
      <svg className="fl" viewBox="18 18 66 66" aria-hidden="true">
        <defs>
          <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves={2} seed={index + 3} />
            <feDisplacementMap in="SourceGraphic" scale="7" />
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
        </defs>
        <rect x="-20" y="-20" width="140" height="140" fill={b.bg} />
        <g filter={`url(#${id})`}>
          {b.petals.map(([x, y, r, s, c, o = 1], i) => (
            <path key={i} d={PETAL} fill={c} opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />
          ))}
          {b.extra}
        </g>
      </svg>
      </span>
      <span className="gl" />
    </span>
  );
}

// The aura: the marbles' own colours, bled out behind them as a faint wash
// that drifts very slowly. Three of the flower colours, toned like the marbles.
const AURA = ["#2f8a8a", "#6aa7bf", "#8ea36d"];

export function Bloom({ tone }: { tone?: BloomTone }) {
  const swap = tone ? TONES[tone].swap : {};
  const aura = Object.fromEntries(AURA.map((c, i) => [`--a${i + 1}`, swap[c] ?? c])) as React.CSSProperties;
  // Touch has no hover, so a tap lights the marbles for a moment instead.
  const [lit, setLit] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    setLit(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLit(false), 1600);
  };
  return (
    <div className={lit ? "bloom lit" : "bloom"} aria-hidden="true" style={aura} onPointerDown={onDown}>
      <span className="aura" />
      {BLOOMS.map((_, i) => (
        <Marble key={i} index={i} tone={tone} />
      ))}
    </div>
  );
}
