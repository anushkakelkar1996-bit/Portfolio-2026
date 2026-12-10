"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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

// Below this scale the canvas text is too small to read (phones), so Fit
// offers a full-screen view the reader can pan around.
const READABLE = 0.45;
const ZOOMED = 0.72;

export function Fit({ w, h, children }: { w: number; h: number; children: React.ReactNode }) {
  const [ref, s] = useScale(w, true);
  // The case study's <main>, once opened: render there so its .hf styles apply.
  const [host, setHost] = useState<Element | null>(null);
  const open = host !== null;
  const close = () => setHost(null);
  const small = s < READABLE;

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setHost(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} style={{ position: "relative", width: "100%", aspectRatio: `${w} / ${h}`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: `scale(${s})`, transformOrigin: "top left" }}>{children}</div>
      {small ? (
        <button type="button" className="fit-expand" onClick={(e) => setHost(e.currentTarget.closest("main") ?? document.body)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
          Tap to view full size
        </button>
      ) : null}
      {host
        ? createPortal(
            <div className="fit-sheet" role="dialog" aria-modal="true" aria-label="Full-size view">
              <button type="button" className="fit-close" onClick={close}>
                Close
              </button>
              <div className="fit-pan">
                <div style={{ width: w * ZOOMED, height: h * ZOOMED, position: "relative" }}>
                  <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: `scale(${ZOOMED})`, transformOrigin: "top left" }}>{children}</div>
                </div>
              </div>
              <p className="fit-hint">Drag to look around</p>
            </div>,
            host,
          )
        : null}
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
