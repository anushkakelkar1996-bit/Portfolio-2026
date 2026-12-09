"use client";

import { useEffect, useRef } from "react";

// The cursor: a small, quiet teal dot that sits exactly under the pointer
// (no easing, no trail). Over links and buttons it grows a touch.
//   dot   - over the page
//   link  - over links and buttons
//   off   - over text fields and iframes, where the native cursor returns
// Mouse and trackpad only; touch and reduced motion keep the CSS cursor.

type Mode = "dot" | "link" | "off";
const INTERACTIVE = 'a, button, [role="button"], summary, label[for], select, .marble, .preel';
const TEXT = 'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"], iframe';

export function MarbleCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const el = ref.current;
    if (!mq.matches || !el) return;
    const root = document.documentElement;
    let x = 0;
    let y = 0;
    let lx: number | null = null;
    let ly = 0;
    let mode: Mode = "dot";
    let scrollTick = 0;

    const modeFor = (t: Element | null): Mode => {
      if (!t) return "dot";
      if (t.closest(TEXT)) return "off";
      if (t.closest(INTERACTIVE)) return "link";
      return "dot";
    };
    const setMode = (m: Mode) => {
      if (m === mode) return;
      mode = m;
      el.dataset.mode = m;
    };
    const show = (on: boolean) => {
      el.dataset.show = on ? "1" : "";
      root.classList.toggle("mc-on", on);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        show(false);
        lx = null;
        return;
      }
      x = e.clientX;
      y = e.clientY;
      if (lx === null) {
        lx = x;
        ly = y;
        setMode(modeFor(e.target as Element));
        show(true);
      }
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      lx = x;
      ly = y;
    };
    const over = (e: PointerEvent) => {
      if (e.pointerType === "mouse") setMode(modeFor(e.target as Element));
    };
    // Scrolling slides new things under a still pointer without an `over`.
    const onScroll = () => {
      if (scrollTick || lx === null) return;
      scrollTick = requestAnimationFrame(() => {
        scrollTick = 0;
        setMode(modeFor(document.elementFromPoint(x, y)));
      });
    };
    const leave = (e: PointerEvent) => {
      if (!e.relatedTarget) {
        show(false);
        lx = null;
      }
    };
    const press = (e: PointerEvent) => {
      if (e.pointerType === "mouse") el.dataset.press = "1";
    };
    const release = () => {
      el.dataset.press = "";
    };

    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    addEventListener("pointerdown", press, { passive: true });
    addEventListener("pointerup", release, { passive: true });
    addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", leave);
      removeEventListener("pointerdown", press);
      removeEventListener("pointerup", release);
      removeEventListener("scroll", onScroll, { capture: true });
      cancelAnimationFrame(scrollTick);
      show(false);
    };
  }, []);

  return (
    <div ref={ref} className="mc" data-mode="dot" aria-hidden="true">
      <div className="mc-b" />
    </div>
  );
}
