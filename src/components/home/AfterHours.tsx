"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Media } from "@/components/home/Mockups";
import { ahIntro, ahItems, ahTypes, type AhCover, type AhItem, type AhType } from "@/content/after-hours";
import "./after-hours.css";

// After Hours: the side builds on one slowly turning ring. On first view it
// spins, slows, then deals the cards flat onto a bench. Drag to spin it,
// "Give it a spin" to pick them back up, click a card for its write-up.
// Phones (and reduced motion) get the bench straight away, no 3D.

const CARD_W = 230;
const TILT = [-2.5, 2, -1.5, 2.5, 1.5, -2, 2.5, -1];

export function AfterHours() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const angle = useRef(0);
  const vel = useRef(-7);
  const drag = useRef<{ x: number; t: number; moved: number } | null>(null);
  const target = useRef<number | null>(null);
  const layTimer = useRef<number | undefined>(undefined);
  const started = useRef(false);
  const dragged = useRef(false);

  const [size, setSize] = useState({ w: 900, h: 560 });
  const [flat, setFlat] = useState(false); // phones and reduced motion: bench only
  const [laid, setLaid] = useState(false);
  const [laying, setLaying] = useState(false);
  const [filter, setFilter] = useState<AhType | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [front, setFront] = useState(0);
  const [kick, setKick] = useState(false);

  const n = ahItems.length;
  const step = 360 / n;
  const R = Math.round(Math.min(420, Math.max(300, size.w * 0.34)));

  // size of the field, and whether we draw the ring at all
  useEffect(() => {
    const el = fieldRef.current;
    if (!el) return;
    const mq = matchMedia("(max-width: 820px), (prefers-reduced-motion: reduce)");
    const sync = () => setFlat(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => {
      mq.removeEventListener("change", sync);
      ro.disconnect();
    };
  }, []);

  const lay = useCallback(() => {
    window.clearTimeout(layTimer.current);
    const a = ((angle.current % 360) + 360) % 360;
    angle.current = a > 180 ? a - 360 : a;
    if (wrapRef.current) wrapRef.current.style.transform = ringTransform(angle.current);
    setOpen(null);
    cardRefs.current.forEach((c) => c?.style.removeProperty("--lit"));
    requestAnimationFrame(() => {
      setLaying(true);
      requestAnimationFrame(() => {
        angle.current = 0;
        setLaid(true);
      });
    });
  }, []);

  const spin = useCallback(() => {
    window.clearTimeout(layTimer.current);
    setOpen(null);
    setLaying(true);
    setLaid(false);
    window.setTimeout(() => setLaying(false), 1100);
    vel.current = -7;
    target.current = null;
    layTimer.current = window.setTimeout(lay, 3000);
  }, [lay]);

  // start spinning the first time the section comes into view
  useEffect(() => {
    const el = fieldRef.current;
    if (!el || flat) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          vel.current = -7;
          layTimer.current = window.setTimeout(lay, 3000);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [flat, lay]);

  // the ring: one rAF loop writes the transform; React only hears about the front card
  useEffect(() => {
    if (flat) return;
    let raf = 0;
    let last = performance.now();
    let lastFront = -1;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(48, now - last) / 16.7;
      last = now;
      const wrap = wrapRef.current;
      if (!wrap || laid || laying) return;
      if (!drag.current && started.current) {
        if (target.current !== null) {
          const d = target.current - angle.current;
          angle.current += d * 0.12 * dt;
          if (Math.abs(d) < 0.2) {
            angle.current = target.current;
            target.current = null;
            vel.current = 0;
          }
        } else {
          vel.current += (-0.12 - vel.current) * 0.025 * dt;
          angle.current += vel.current * dt;
        }
      }
      wrap.style.transform = ringTransform(angle.current);
      let f = 0;
      let best = 999;
      cardRefs.current.forEach((c, i) => {
        if (!c) return;
        const d = Math.abs(norm(i * step + angle.current));
        if (d < best) {
          best = d;
          f = i;
        }
        c.style.setProperty("--lit", (1 - (Math.min(d, 180) / 180) * 0.35).toFixed(3));
      });
      if (f !== lastFront) {
        lastFront = f;
        setFront(f);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [flat, laid, laying, step]);

  // keep the wrap's transform in step with the mode
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (flat || laid) wrap.style.transform = "none";
    else if (laying) wrap.style.transform = ringTransform(0);
  }, [flat, laid, laying]);

  useEffect(() => {
    if (!laid) return;
    const t = window.setTimeout(() => setLaying(false), 1300);
    return () => window.clearTimeout(t);
  }, [laid]);

  useEffect(() => () => window.clearTimeout(layTimer.current), []);

  // dragging the ring
  const down = (e: React.PointerEvent) => {
    if (flat || laid || e.button !== 0) return;
    window.clearTimeout(layTimer.current);
    started.current = true;
    drag.current = { x: e.clientX, t: performance.now(), moved: 0 };
    target.current = null;
    vel.current = 0;
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const now = performance.now();
    d.moved += Math.abs(dx);
    angle.current += dx * 0.18;
    vel.current = ((dx * 0.18) / Math.max(1, now - d.t)) * 16.7;
    d.x = e.clientX;
    d.t = now;
  };
  const up = () => {
    const d = drag.current;
    if (!d) return;
    dragged.current = d.moved > 6;
    if (performance.now() - d.t > 90) vel.current = 0;
    drag.current = null;
  };

  const openCard = (i: number) => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    if (!flat && !laid) {
      window.clearTimeout(layTimer.current);
      target.current = angle.current - norm(i * step + angle.current);
    }
    setOpen(i);
  };

  const toggle = () => {
    setKick(true);
    window.setTimeout(() => setKick(false), 650);
    if (laid) spin();
    else lay();
  };

  // where each card lands on the bench: rows of four, the last row centred
  const bench = useMemo(() => {
    const { w, h } = size;
    const perRow = 4;
    const cell = w / perRow;
    const s = Math.min(0.95, (cell - 28) / CARD_W);
    const rows = Math.ceil(n / perRow);
    return ahItems.map((_, i) => {
      const r = Math.floor(i / perRow);
      const inRow = r === rows - 1 ? n - r * perRow : perRow;
      const c = i - r * perRow;
      const x = (c + 0.5) * cell + ((perRow - inRow) * cell) / 2 - w / 2;
      const y = (rows === 1 ? 0 : (r / (rows - 1) - 0.5) * h * 0.5) + 6;
      return `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0) rotate(${TILT[i % TILT.length]}deg) scale(${s.toFixed(3)})`;
    });
  }, [size, n]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    ahItems.forEach((it) => (c[it.type] = (c[it.type] ?? 0) + 1));
    return c;
  }, []);

  const opened = open !== null ? ahItems[open] : null;
  const frontItem = ahItems[front];

  return (
    <section id="projects" className="lab ah" aria-labelledby="ah-h">
      <div className="labhead">
        <h2 className="sec-title" id="ah-h">
          After Hours <span className="ah-oclock">(code × design o’clock)</span>
        </h2>
        {!flat && (
          <button type="button" className={`labmore ah-spin${kick ? " kick" : ""}`} onClick={toggle}>
            <svg className={`ah-fan${laid ? " slow" : ""}`} viewBox="0 0 24 24" aria-hidden="true">
              <g className="f1"><rect x="8" y="4" width="8" height="11" rx="2" /></g>
              <g className="f3"><rect x="8" y="4" width="8" height="11" rx="2" /></g>
              <g className="f2"><rect x="8" y="4" width="8" height="11" rx="2" /></g>
            </svg>
            {laid ? "Give it a spin" : "Lay them out"}
          </button>
        )}
        <p className="labsub">
          {ahIntro[0]} <span className="ah-p2">{ahIntro[1]}</span>
        </p>
      </div>

      <div className="ah-seg" role="group" aria-label="Show projects by type">
        <button type="button" className={filter === null ? "on" : ""} aria-pressed={filter === null} onClick={() => setFilter(null)}>
          All <span>{n}</span>
        </button>
        {ahTypes.map((t) => (
          <button key={t.type} type="button" className={filter === t.type ? "on" : ""} aria-pressed={filter === t.type} onClick={() => setFilter(t.type)}>
            {t.plural} <span>{counts[t.type] ?? 0}</span>
          </button>
        ))}
      </div>

      <div
        ref={fieldRef}
        className={`ah-field${flat ? " flat" : ""}${laid ? " laid" : ""}`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
        onPointerCancel={up}
      >
        <div ref={wrapRef} className={`ah-wrap${laying ? " laying" : ""}`}>
          {ahItems.map((it, i) => {
            const dim = filter !== null && it.type !== filter;
            const style: React.CSSProperties = flat
              ? {}
              : {
                  transform: laid ? bench[i] : `rotateY(${i * step}deg) translateZ(${R}px)`,
                  transitionDelay: laid ? `${i * 45}ms` : "0ms",
                };
            return (
              <button
                key={it.name}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                type="button"
                className={`ah-card${laying || laid ? " fly" : ""}${dim ? " dim" : ""}`}
                style={style}
                onClick={() => openCard(i)}
                aria-label={`${it.name}: ${it.pitch}`}
              >
                <Cover kind={it.cover} />
                <span className="fcap">
                  <b>{it.name}</b>
                  <span className="ptags">{it.tags}</span>
                </span>
              </button>
            );
          })}
        </div>
        {!flat && (
          <p className={`ah-front${laid ? " gone" : ""}`} aria-live="polite">
            <span className="ah-front-name">{frontItem.name}</span>
            <span className="ah-front-n">
              {front + 1} / {n}
            </span>
            <span className="ah-front-pitch">{frontItem.pitch}</span>
          </p>
        )}
      </div>

      {opened && <Panel item={opened} onClose={() => setOpen(null)} />}
    </section>
  );
}

function ringTransform(a: number) {
  return `translateY(-34px) rotateX(-8deg) rotateY(${a.toFixed(2)}deg)`;
}
function norm(x: number) {
  return (((x % 360) + 540) % 360) - 180;
}

// The write-up: the card grows into a panel over the section.
function Panel({ item, onClose }: { item: AhItem; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      before?.focus();
    };
  }, [onClose]);
  const external = item.href.startsWith("http");
  return (
    <div className="ah-zoom" onClick={onClose}>
      <div className="ah-zcard" role="dialog" aria-modal="true" aria-labelledby="ah-zh" onClick={(e) => e.stopPropagation()}>
        <div className="ah-zmedia">
          <Cover kind={item.cover} />
        </div>
        <div className="ah-zbody">
          <div className="ah-ztop">
            <span>{item.type}</span>
            <button ref={close} type="button" className="ah-close" onClick={onClose} aria-label="Close">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </button>
          </div>
          <h3 id="ah-zh">{item.name}</h3>
          <p className="ah-why">{item.why}</p>
          {item.motive && <p className="ah-motive">{item.motive}</p>}
          <p className="ptags">{item.tags}</p>
          <a className="labmore ah-open" href={item.href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
            Open project
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 3h7v7M13 3 4 12" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

// ---------- covers ----------

const TYPED: Record<string, string[]> = {
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
};
const TYPED_CELLS = "TYPED".split("").flatMap((L, li) =>
  TYPED[L].flatMap((line, r) =>
    line.split("").flatMap((v, k) => {
      if (v !== "1") return [];
      const col = li * 6 + k;
      return [{ x: (col / 29) * 100, y: (r / 7) * 100, d: col * 0.05, ch: "typed"[(col + r) % 5] }];
    }),
  ),
);
const SHELF = [
  ["Speculative Everything", "#334a7a", "#fbf7ee", 66, -1, 0],
  ["Could Should Might Don’t", "#f4e8c4", "#1b1b1b", 72, 1.5, 3],
  ["Thinking in Systems", "#1c1c1c", "#fbf7ee", 60, -1.5, -4],
  ["The Invention of Design", "#d9d2f2", "#334a7a", 70, 1, 5],
  ["Detail in Typography", "#bd5c38", "#f4e8c4", 62, -2, -3],
  ["Calm Technology", "#3d6b54", "#f4e8c4", 68, 1.2, 2],
] as const;
const STARS = [
  [8, 10, 0],
  [22, 6, 0.6],
  [40, 14, 1.2],
  [58, 5, 0.3],
  [88, 22, 0.9],
  [92, 48, 1.5],
  [6, 40, 1.8],
];

function Cover({ kind }: { kind: AhCover }) {
  if (kind === "nw") return <Media mock="nw" ratio="4 / 3" />;
  if (kind === "bit") return <Media mock="bit" ratio="4 / 3" />;
  return (
    <span className="media ah-cov" style={{ "--ar": "4 / 3", "--bg": "#f2f0ec" } as React.CSSProperties} aria-hidden="true">
      {kind === "mughal" && <video src="/after-hours/mughal-clip.mp4" poster="/after-hours/mughal-sphere.jpg" autoPlay muted loop playsInline />}
      {kind === "cue" && (
        <span className="cuec">
          <span className="cue-chip">
            Cue <span>· overshoot</span>
          </span>
          <span className="cue-track">
            <span className="cue-ball g2" />
            <span className="cue-ball g1" />
            <span className="cue-ball" />
          </span>
          <span className="cue-code">cubic-bezier(0.5, -0.3, 0.3, 1.4)</span>
        </span>
      )}
      {kind === "contrast" && (
        <span className="fcx">
          <span className="fcx-sample">
            <span className="fcx-aa">Aa</span>
            <span className="fcx-line">Your invoice is ready</span>
          </span>
          <span className="fcx-meta">
            <span className="fcx-ratio">
              <span className="bad">3.45:1</span>
              <span className="good">4.51:1</span>
            </span>
            <span className="fcx-badge">
              <span className="bad">Fails</span>
              <span className="good">Passes AA</span>
            </span>
          </span>
          <span className="fcx-swatch">
            <i className="a" />
            <span>→</span>
            <i className="b" />
          </span>
        </span>
      )}
      {kind === "posy" && (
        <span className="posyc">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/after-hours/posy.jpg" alt="" />
          {STARS.map(([x, y, d], i) => (
            <i key={i} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} />
          ))}
        </span>
      )}
      {kind === "typed" && (
        <span className="typc">
          <span className="typ-grid">
            {TYPED_CELLS.map((c, i) => (
              <span key={i} className="typ-cell" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
                <b style={{ animationDelay: `${c.d}s` }} />
                <s style={{ animationDelay: `${c.d}s` }}>{c.ch}</s>
              </span>
            ))}
          </span>
          <span className="typ-tabs">
            <span>Blocks</span>
            <span>Letters</span>
            <span>Shade</span>
            <span>Binary</span>
          </span>
        </span>
      )}
      {kind === "shelf" && (
        <span className="shelfc">
          <span className="shelf-lbl">My design shelf</span>
          {SHELF.map(([t, bg, fg, w, r, o], i) => (
            <span
              key={t}
              className="shelf-bk"
              style={
                {
                  bottom: `${10 + i * 11.2}%`,
                  width: `${w}%`,
                  background: bg,
                  color: fg,
                  marginLeft: `${o}%`,
                  animationDelay: `${i * 0.35}s`,
                  "--r": `${r}deg`,
                } as React.CSSProperties
              }
            >
              {t}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
