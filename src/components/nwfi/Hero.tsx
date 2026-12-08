"use client";

// The landing. A town of borrowed landmarks floats in the clouds; scrolling
// pins it and runs the day down: the sun sets, the sky darkens to night, the
// stars come out, then the room of the book fades up underneath.

import { useEffect, useRef } from "react";

// Map progress p onto 0..1 between a and b.
const span = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

// Fixed star field, so the server and the browser draw the same sky.
const STARS = Array.from({ length: 70 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const round = (n: number) => Math.round(n * 100) / 100;
  return { x: round(r(1) * 100), y: round(r(2) * 52), s: r(3) < 0.15 ? 3 : r(3) < 0.5 ? 2 : 1, d: round(r(4) * 4) };
});

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const e: Record<string, HTMLElement> = {};
    section.querySelectorAll<HTMLElement>("[data-l]").forEach((el) => (e[el.dataset.l!] = el));

    // A link straight to a word skips the landing and opens on the book.
    if (location.hash) {
      const book = document.getElementById("book");
      if (book) window.scrollTo({ top: book.offsetTop, behavior: "instant" as ScrollBehavior });
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0;
    let p = 0;
    let raf = 0;

    const measure = () => {
      const r = section.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      target = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
    };

    const draw = () => {
      const dusk = span(p, 0.12, 0.5);
      const night = span(p, 0.35, 0.78);
      const out = span(p, 0.84, 1);

      // The camera drifts back and down a touch as the day goes.
      if (e.art && !reduced) e.art.style.transform = `scale(${1.08 - 0.08 * span(p, 0, 0.84)}) translateY(${p * 2}%)`;
      // Sun arcs down behind the town; the moon rises on the other side.
      if (e.sun) {
        const s = span(p, 0, 0.55);
        e.sun.style.transform = `translate(${-s * 12}vw, ${s * 44}vh)`;
        e.sun.style.opacity = String(1 - span(p, 0.42, 0.58));
      }
      if (e.moon) {
        const m = span(p, 0.5, 0.82);
        e.moon.style.transform = `translate(0, ${(1 - m) * 30}vh)`;
        e.moon.style.opacity = String(m * (1 - out));
      }
      if (e.dusk) e.dusk.style.opacity = String(Math.sin(Math.PI * dusk) * 0.9 * (1 - night * 0.6));
      if (e.night) e.night.style.opacity = String(night * 0.82);
      if (e.stars) e.stars.style.opacity = String(span(p, 0.55, 0.85) * (1 - out));
      if (e.title) {
        e.title.style.opacity = String(1 - out);
        e.title.style.filter = out > 0.01 ? `blur(${(out * 8).toFixed(1)}px)` : "";
        e.title.style.transform = `translateY(${-out * 40}px)`;
      }
      if (e.cue) e.cue.style.opacity = String(1 - span(p, 0, 0.06));
      if (e.room) e.room.style.opacity = String(out);
    };

    const tick = () => {
      // Ease toward the scroll position so the scrub glides instead of stepping.
      p += (target - p) * (reduced ? 1 : 0.12);
      if (Math.abs(target - p) < 0.0005) p = target;
      draw();
      raf = p === target ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    p = target;
    draw();
    section.classList.add("is-ready");
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const open = () => {
    const book = document.getElementById("book");
    if (book) window.scrollTo({ top: book.offsetTop, behavior: "smooth" });
  };

  return (
    <section className="nwh" ref={root} aria-label="No Word For It">
      <div className="nwh-pin">
        <div className="nwh-art" data-l="art" />
        {/* The sun sinks into the cloud bank: everything below it is masked off. */}
        <div className="nwh-horizon">
          <div className="nwh-sun" data-l="sun" />
        </div>
        <div className="nwh-dusk" data-l="dusk" />
        <div className="nwh-night" data-l="night" />
        <div className="nwh-stars" data-l="stars" aria-hidden="true">
          {STARS.map((s, i) => (
            <i
              key={i}
              style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.s}px`, height: `${s.s}px`, animationDelay: `-${s.d}s` }}
            />
          ))}
        </div>
        <div className="nwh-horizon">
          <div className="nwh-moon" data-l="moon" />
        </div>
        <div className="nwh-grain" />

        <header className="nwh-top">
          <a className="nwh-back" href="/#projects">
            <span aria-hidden="true">←</span> Portfolio
          </a>
          <button type="button" onClick={open}>
            Open the book
          </button>
        </header>

        <div className="nwh-title" data-l="title">
          <h1>
            <span>No</span> <span>Word</span> <span>For</span> <span>It</span>
          </h1>
          <p>Fifty words English doesn't have, voiced in their own languages. My experiment with unfamiliar words and voice AI.</p>
        </div>

        <button type="button" className="nwh-cue" data-l="cue" onClick={open}>
          Scroll to open the book
        </button>
        <div className="nwh-room" data-l="room" />
      </div>
    </section>
  );
}
