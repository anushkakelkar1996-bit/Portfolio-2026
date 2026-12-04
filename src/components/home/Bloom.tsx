"use client";

import { useRef } from "react";

// Three glass marbles, each holding a soft painted flower close-up: rose,
// peach and mauve. The flowers turn slowly; the glass shine follows the
// cursor; hovering the set fans the marbles out.

type Petal = [x: number, y: number, rotate: number, scale: number, color: string, opacity?: number];

const PETAL = "M0 0 C8 -19 32 -18 42 0 C32 18 8 19 0 0Z";

const BLOOMS: { bg: string; petals: Petal[]; extra: React.ReactNode }[] = [
  {
    bg: "#f1e3d3",
    petals: [
      [8, 80, -40, 1.6, "#8ea36d", 0.9],
      [70, 92, -100, 1.2, "#6f8a52", 0.8],
      [50, 52, -150, 1.25, "#e58fae"],
      [50, 52, -30, 1.25, "#d8607c"],
      [50, 52, -90, 1.1, "#f2b8c6"],
      [50, 52, 200, 0.7, "#fbeee4", 0.9],
    ],
    extra: <ellipse cx="54" cy="46" rx="5" ry="9" fill="#9c2f45" opacity=".55" transform="rotate(20 54 46)" />,
  },
  {
    bg: "#f3e6d8",
    petals: [
      [0, 30, 20, 1.5, "#a3b37f", 0.85],
      [96, 70, 170, 1.3, "#7f985e", 0.8],
      [52, 50, -120, 1.2, "#f8d9c6"],
      [52, 50, 10, 1.1, "#f2b49c"],
      [52, 50, 120, 1.05, "#fdeee2"],
      [30, 20, 40, 0.9, "#e9927f", 0.85],
    ],
    extra: <circle cx="52" cy="50" r="4" fill="#e7c766" opacity=".8" />,
  },
  {
    bg: "#f1dde4",
    petals: [
      [10, 10, 45, 1.4, "#8ea36d", 0.8],
      [48, 56, -70, 1.3, "#b9577f"],
      [48, 56, 30, 1.25, "#d27ea3"],
      [48, 56, 150, 1.2, "#e3a6c3"],
      [48, 56, -170, 1.1, "#f1cfdf"],
    ],
    extra: (
      <>
        <ellipse cx="50" cy="56" rx="6" ry="4" fill="#5a2a2a" opacity=".45" />
        <circle cx="47" cy="52" r="1.6" fill="#f3d27a" />
        <circle cx="53" cy="58" r="1.4" fill="#f3d27a" />
        <circle cx="55" cy="51" r="1.2" fill="#f3d27a" />
      </>
    ),
  },
];

function Marble({ index }: { index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const b = BLOOMS[index];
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
      <span className="gl" />
    </span>
  );
}

export function Bloom() {
  return (
    <div className="bloom" aria-hidden="true">
      {BLOOMS.map((_, i) => (
        <Marble key={i} index={i} />
      ))}
    </div>
  );
}
