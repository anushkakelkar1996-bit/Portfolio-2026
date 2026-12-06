"use client";

import { useLayoutEffect, useRef, useState } from "react";

// Renders a fixed-size canvas piece (w x h) and scales it to the width it is
// given. Fit scales up or down; Shrink only ever scales down.
function useScale(w: number, grow: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const cw = el.clientWidth;
      if (cw) setS(grow ? cw / w : Math.min(1, cw / w));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, grow]);
  return [ref, s] as const;
}

export function Fit({ w, h, children }: { w: number; h: number; children: React.ReactNode }) {
  const [ref, s] = useScale(w, true);
  return (
    <div ref={ref} style={{ position: "relative", width: "100%", aspectRatio: `${w} / ${h}`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: `scale(${s})`, transformOrigin: "top left" }}>{children}</div>
    </div>
  );
}

export function Shrink({ w, h, children }: { w: number; h: number; children: React.ReactNode }) {
  const [ref, s] = useScale(w, false);
  return (
    <div ref={ref} style={{ width: "100%", maxWidth: w, height: h * s, display: "flex", justifyContent: "center" }}>
      <div style={{ width: w, height: h, flex: "none", transform: `scale(${s})`, transformOrigin: "top center" }}>{children}</div>
    </div>
  );
}
