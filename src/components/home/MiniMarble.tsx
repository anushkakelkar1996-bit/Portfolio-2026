"use client";

import { useId } from "react";
import { BLOOMS, PETAL } from "./Bloom";

// A small, still copy of one of the sidebar marbles: the same painted flower
// under the same glass, for use as a brand mark elsewhere on the page.
export function MiniMarble({ index, turn = 0, className = "" }: { index: number; turn?: number; className?: string }) {
  const b = BLOOMS[index % BLOOMS.length];
  // useId keeps each copy's filter separate when the same marble appears twice.
  const id = `mini-paint-${useId().replace(/:/g, "")}`;
  return (
    <span className={`mm ${className}`} aria-hidden="true">
      <svg className="mm-art" viewBox="18 18 66 66" style={{ "--turn": `${turn}deg` } as React.CSSProperties}>
        <defs>
          <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves={2} seed={index + 3} />
            <feDisplacementMap in="SourceGraphic" scale="7" />
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
        </defs>
        <rect x="-20" y="-20" width="140" height="140" fill={b.bg} />
        <g filter={`url(#${id})`}>
          {b.petals.map(([x, y, r, sc, c, o = 1], i) => (
            <path key={i} d={PETAL} fill={c} opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${sc})`} />
          ))}
          {b.extra}
        </g>
      </svg>
    </span>
  );
}
