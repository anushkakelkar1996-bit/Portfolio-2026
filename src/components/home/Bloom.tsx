"use client";

import { useEffect, useRef, useState } from "react";

// Three glass marbles, each holding a soft painted flower close-up. All three
// share one colour mix (teal, aqua, blue-teal and leaf green) and only the
// balance shifts: teal-led, aqua-led, blue-led. The flowers turn slowly; the
// glass shine follows the cursor; hovering the set fans the marbles out.
// They are also real objects: grab one and throw it. It rolls (the painting
// turns with the distance travelled while the shine stays put), knocks the
// others, bounces off the sidebar's edges and rolls back home.

type Petal = [x: number, y: number, rotate: number, scale: number, color: string, opacity?: number];

export const PETAL = "M0 0 C8 -19 32 -18 42 0 C32 18 8 19 0 0Z";

export const BLOOMS: { bg: string; petals: Petal[]; extra: React.ReactNode }[] = [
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

function Marble({ index, tone, setRef }: { index: number; tone?: BloomTone; setRef: (el: HTMLSpanElement | null) => void }) {
  const ref = useRef<HTMLSpanElement | null>(null);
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
    <span
      ref={(el) => {
        ref.current = el;
        setRef(el);
      }}
      className="marble" onPointerMove={onMove} onPointerLeave={onLeave}>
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
  const marbles = useRef<(HTMLSpanElement | null)[]>([]);
  const wrap = useRef<HTMLDivElement>(null);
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
  // A marble rolling back home swells the colour for a moment.
  useFlick(marbles, wrap, () => {
    setLit(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLit(false), 1100);
  });
  return (
    <div ref={wrap} className={lit ? "bloom lit" : "bloom"} aria-hidden="true" style={aura} onPointerDown={onDown}>
      <span className="aura" />
      {BLOOMS.map((_, i) => (
        <Marble key={i} index={i} tone={tone} setRef={(el) => (marbles.current[i] = el)} />
      ))}
    </div>
  );
}

// ---------- flick physics ----------
// One loop drives all three. Offsets are kept relative to each marble's home
// spot and written to the CSS `translate` property, so the hover fan
// (`transform`) still composes on top.
type Body = { x: number; y: number; vx: number; vy: number; roll: number; loose: boolean; since: number; far: number };

function useFlick(
  refs: React.RefObject<(HTMLSpanElement | null)[]>,
  wrap: React.RefObject<HTMLDivElement | null>,
  onHome: () => void,
) {
  const homeCb = useRef(onHome);
  useEffect(() => {
    homeCb.current = onHome;
  });
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = refs.current.filter((e): e is HTMLSpanElement => !!e);
    const box = wrap.current;
    if (els.length !== 3 || !box) return;
    const root = document.documentElement;
    const bodies: Body[] = els.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, roll: 0, loose: false, since: 0, far: 0 }));
    let held: { i: number; id: number; gx: number; gy: number; trail: { t: number; x: number; y: number }[]; moved: number } | null = null;
    let raf = 0;
    let last = 0;
    // Home centres (page space, without our offset) and the area marbles may roam.
    let homes: { x: number; y: number }[] = [];
    let walls = { l: 0, r: 0, t: 0, b: 0 };
    const R = () => els[0].offsetWidth / 2;
    // The marbles overlap by 12px at rest, so they collide at that distance.
    const touch = () => R() * 2 - 12 * (R() / 26);

    const measure = () => {
      homes = els.map((el, i) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2 - bodies[i].x, y: r.top + r.height / 2 - bodies[i].y };
      });
      const side = (box.closest("aside") ?? document.body).getBoundingClientRect();
      walls = { l: side.left + 8, r: side.right - 8, t: Math.max(side.top, 0) + 8, b: Math.min(side.bottom, innerHeight) - 8 };
    };

    const paint = (i: number) => {
      const b = bodies[i];
      const el = els[i];
      const away = Math.abs(b.x) > 0.3 || Math.abs(b.y) > 0.3;
      el.style.translate = away ? `${b.x.toFixed(2)}px ${b.y.toFixed(2)}px` : "";
      el.style.zIndex = held?.i === i ? "6" : away ? "5" : "";
      const clip = el.querySelector<HTMLElement>(".mclip");
      if (clip) clip.style.rotate = `${b.roll.toFixed(1)}deg`;
    };

    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
      last = now;
      const r = R();
      const min = touch();
      let busy = !!held;
      bodies.forEach((b, i) => {
        if (held?.i === i) return;
        if (!b.loose && !b.x && !b.y) return;
        const px = b.x;
        const py = b.y;
        const speed = Math.hypot(b.vx, b.vy);
        b.since += dt;
        if (b.since > 0.7 || speed < 60) {
          // Rolling home: a critically damped spring, so it arrives without wobble.
          const k = 70;
          const c = 2 * Math.sqrt(k);
          b.vx += (-k * b.x - c * b.vx) * dt;
          b.vy += (-k * b.y - c * b.vy) * dt;
        } else {
          const f = Math.exp(-2.4 * dt);
          b.vx *= f;
          b.vy *= f;
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        // Bounce softly off the sidebar's edges.
        const h = homes[i];
        const cx = h.x + b.x;
        const cy = h.y + b.y;
        if (cx - r < walls.l) { b.x = walls.l + r - h.x; b.vx = Math.abs(b.vx) * 0.5; }
        if (cx + r > walls.r) { b.x = walls.r - r - h.x; b.vx = -Math.abs(b.vx) * 0.5; }
        if (cy - r < walls.t) { b.y = walls.t + r - h.y; b.vy = Math.abs(b.vy) * 0.5; }
        if (cy + r > walls.b) { b.y = walls.b - r - h.y; b.vy = -Math.abs(b.vy) * 0.5; }
        b.roll += ((b.x - px) + (b.y - py) * 0.5) / r * (180 / Math.PI);
        b.far = Math.max(b.far, Math.hypot(b.x, b.y));
        if (Math.abs(b.x) < 0.3 && Math.abs(b.y) < 0.3 && Math.hypot(b.vx, b.vy) < 4) {
          const wasFar = b.far > 40;
          Object.assign(b, { x: 0, y: 0, vx: 0, vy: 0, loose: false, far: 0 });
          if (wasFar) homeCb.current();
        } else busy = true;
      });
      // Marbles knock each other. The held one is pinned to the finger.
      for (let i = 0; i < 3; i++)
        for (let j = i + 1; j < 3; j++) {
          const a = bodies[i];
          const b = bodies[j];
          if (!a.loose && !b.loose && held?.i !== i && held?.i !== j) continue;
          const dx = homes[j].x + b.x - (homes[i].x + a.x);
          const dy = homes[j].y + b.y - (homes[i].y + a.y);
          const d = Math.hypot(dx, dy) || 0.01;
          if (d >= min - 0.5) continue;
          // At home they sit exactly `min` apart; only a real hit counts.
          const nx = dx / d;
          const ny = dy / d;
          const push = min - d;
          const wi = held?.i === i ? 0 : held?.i === j ? 1 : 0.5;
          a.x -= nx * push * wi;
          a.y -= ny * push * wi;
          b.x += nx * push * (1 - wi);
          b.y += ny * push * (1 - wi);
          const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rel < 0) {
            const imp = -1.6 * rel;
            if (wi) { a.vx -= imp * nx * wi; a.vy -= imp * ny * wi; }
            if (1 - wi) { b.vx += imp * nx * (1 - wi); b.vy += imp * ny * (1 - wi); }
          }
          [a, b].forEach((o) => {
            if (!o.loose) { o.loose = true; o.since = 0; }
          });
          busy = true;
        }
      bodies.forEach((_, i) => paint(i));
      box.classList.toggle("loose", busy);
      raf = busy ? requestAnimationFrame(step) : 0;
    };
    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    const down = (i: number) => (e: PointerEvent) => {
      if (e.button) return;
      measure();
      const b = bodies[i];
      const h = homes[i];
      held = { i, id: e.pointerId, gx: e.clientX - (h.x + b.x), gy: e.clientY - (h.y + b.y), trail: [], moved: 0 };
      b.vx = b.vy = 0;
      b.loose = true;
      root.classList.add("marble-held");
      kick();
      try {
        els[i].setPointerCapture(e.pointerId);
      } catch {}
    };
    const move = (e: PointerEvent) => {
      if (!held || e.pointerId !== held.id) return;
      const b = bodies[held.i];
      const h = homes[held.i];
      const r = R();
      const px = b.x;
      const py = b.y;
      const cx = Math.min(walls.r - r, Math.max(walls.l + r, e.clientX - held.gx));
      const cy = Math.min(walls.b - r, Math.max(walls.t + r, e.clientY - held.gy));
      b.x = cx - h.x;
      b.y = cy - h.y;
      b.roll += ((b.x - px) + (b.y - py) * 0.5) / r * (180 / Math.PI);
      b.far = Math.max(b.far, Math.hypot(b.x, b.y));
      held.moved += Math.hypot(b.x - px, b.y - py);
      const t = performance.now();
      held.trail.push({ t, x: b.x, y: b.y });
      while (held.trail.length > 2 && t - held.trail[0].t > 90) held.trail.shift();
    };
    const up = (e: PointerEvent) => {
      if (!held || e.pointerId !== held.id) return;
      const b = bodies[held.i];
      const tr = held.trail;
      if (tr.length > 1) {
        const a = tr[0];
        const z = tr[tr.length - 1];
        const s = Math.max(16, z.t - a.t) / 1000;
        const cap = 2600;
        b.vx = Math.max(-cap, Math.min(cap, (z.x - a.x) / s));
        b.vy = Math.max(-cap, Math.min(cap, (z.y - a.y) / s));
      }
      // Released after resting still in the hand: no throw, just roll home.
      if (tr.length && performance.now() - tr[tr.length - 1].t > 90) b.vx = b.vy = 0;
      b.since = 0;
      b.loose = true;
      held = null;
      root.classList.remove("marble-held");
      kick();
    };

    const offs = els.map((el, i) => {
      const d = down(i);
      el.addEventListener("pointerdown", d);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      return () => {
        el.removeEventListener("pointerdown", d);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
      };
    });
    return () => {
      offs.forEach((f) => f());
      cancelAnimationFrame(raf);
      root.classList.remove("marble-held");
    };
  }, [refs, wrap]);
}
