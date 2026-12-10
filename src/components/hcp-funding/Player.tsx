"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import "./film.css";

// The engine behind every film in the case study: a real prototype on a
// 1440x1000 canvas, driven by a scripted cursor. Every click is a real click,
// so a film can never drift from the screens. A camera eases in on what
// matters, a spotlight dims the rest, callouts pin to what to look at, and one
// plain caption explains each beat. Pauses out of view; when paused, the
// prototype is live to click around.

export const W = 1440;
export const H = 1000;

type Cam = { x: number; y: number; z: number };
type Box = { x: number; y: number; w: number; h: number };
export type Root = HTMLElement | null;
export type Target = (r: Root) => HTMLElement | null | undefined;
export type Tone = "bad" | "good";
export type Side = "left" | "right" | "top" | "bottom";

export type Api = {
  scene: (s: string) => Promise<void>;
  card: (on: boolean) => void;
  wait: (ms: number) => Promise<void>;
  look: (t: Target | null, z?: number, o?: { ax?: number; ay?: number; xT?: Target }) => void;
  lookAt: (x: number, y: number, z: number) => void;
  spot: (t: Target | null, pad?: number) => void;
  note: (t: Target, label: string, o?: { side?: Side; tone?: Tone; pad?: number }) => void;
  clear: () => void;
  move: (t: Target, o?: { dx?: number; dy?: number }) => Promise<void>;
  click: (t: Target, o?: { dx?: number; dy?: number }) => Promise<void>;
  hide: () => void;
};

export type Chapter = { cap: string; sub: string; dur: number; tag?: string; run: (a: Api) => Promise<void> };

// ---------- targets, always found inside one player's canvas ----------
export const all = (r: Root, sel: string) => [...(r?.querySelectorAll<HTMLElement>(sel) ?? [])];
export const txt = (e: Element) => (e.textContent || "").trim();
export const btn = (t: string): Target => (r) => all(r, "button").find((e) => txt(e) === t);
export const ask = (t: string): Target => (r) => all(r, "button.fx-ask").find((e) => txt(e) === t);
export const nav = (t: string): Target => (r) => all(r, ".fx-ni").find((e) => txt(e) === t);
export const up = (e: HTMLElement | null | undefined, sel: string) => (e?.closest(sel) as HTMLElement | null) ?? null;
export const chat: Target = (r) => all(r, "aside.fx-chat")[0];
// the newest HCP AI answer bubble, and the parts inside it
const bubbles = (r: Root) => all(r, ".fx-chat .fx-bub").filter((d) => d.style.background === "rgb(245, 245, 245)" || d.style.backgroundColor === "rgb(245, 245, 245)");
export const answer: Target = (r) => bubbles(r).at(-1);
export const answerText: Target = (r) => answer(r)?.querySelector<HTMLElement>(":scope > span:first-child");
export const answerRows: Target = (r) => answer(r)?.querySelector<HTMLElement>(":scope > span[style*='grid']");
export const answerFoot: Target = (r) => answer(r)?.querySelector<HTMLElement>(":scope > span[style*='12px']");
export const answerAct: Target = (r) => answer(r)?.querySelector<HTMLElement>("button");
export const answerRow = (k: string): Target => (r) => [...(answerRows(r)?.children ?? [])].find((e) => txt(e).startsWith(k)) as HTMLElement | undefined;

// A fake element that spans two elements, so a column can be spotlit.
export function span(a: HTMLElement, b: HTMLElement) {
  const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
  const fake = { getBoundingClientRect: () => new DOMRect(Math.min(ra.left, rb.left), ra.top, Math.max(ra.width, rb.width), rb.bottom - ra.top), click() {} };
  return fake as unknown as HTMLElement;
}

type NoteT = { t: Target; label: string; side: Side; tone: Tone; pad: number };
type NoteBox = Box & { label: string; side: Side; tone: Tone };

export function Player({
  chapters,
  render,
  first,
  endCard,
  head,
  label,
  className = "",
  zoomPhone = 1.9,
}: {
  chapters: Chapter[];
  render: (scene: string, mount: number) => ReactNode;
  first: string;
  endCard?: ReactNode;
  head?: (ch: number, jump: (i: number) => void) => ReactNode;
  label: string;
  className?: string;
  zoomPhone?: number;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0);
  const [ready, setReady] = useState(false);
  const [scene, setScene] = useState(first);
  const [mount, setMount] = useState(0);
  const [card, setCard] = useState(false);
  const [cam, setCam] = useState<Cam>({ x: 0, y: 0, z: 1 });
  const [spot, setSpot] = useState<Box | null>(null);
  const [notes, setNotes] = useState<NoteBox[]>([]);
  const [cur, setCur] = useState({ x: 980, y: 620, on: false, dur: 900 });
  const [press, setPress] = useState(0);
  const [ch, setCh] = useState(0);
  const [prog, setProg] = useState(0);
  const [paused, setPaused] = useState(false);
  const [instant, setInstant] = useState(false);

  const live = useRef({ paused: false, visible: false, run: 0, elapsed: 0, z: 1, s: 0.79, instant: false });

  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const v = el.clientWidth / W;
      live.current.s = v;
      setS(v);
      requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // canvas coordinates of an element, whatever the camera is doing. The scale
  // comes from the canvas's on-screen size, not its CSS transform: the page
  // can be CSS-zoomed (very wide windows), and rects include that zoom.
  const where = useCallback((e: HTMLElement | null | undefined): Box | null => {
    const c = canvas.current;
    if (!c || !e) return null;
    const cr = c.getBoundingClientRect(), r = e.getBoundingClientRect();
    const k = cr.width / W || 1;
    return { x: (r.left - cr.left) / k, y: (r.top - cr.top) / k, w: r.width / k, h: r.height / k };
  }, []);
  const find = useCallback((t: Target | null | undefined) => (t ? t(canvas.current) : null), []);

  const lastSpot = useRef<Box | null>(null);
  const spotT = useRef<{ t: Target; pad: number } | null>(null);
  const noteT = useRef<NoteT[]>([]);
  const measure = useCallback(() => {
    const st = spotT.current;
    const b = st ? where(find(st.t)) : null;
    const pad = st?.pad ?? 0;
    const n: Box | null = b ? { x: b.x - pad, y: b.y - pad, w: b.w + pad * 2, h: b.h + pad * 2 } : null;
    setSpot((o) => {
      if (!o || !n) return o === n ? o : n;
      const same = Math.abs(o.x - n.x) + Math.abs(o.y - n.y) + Math.abs(o.w - n.w) + Math.abs(o.h - n.h) < 1;
      return same ? o : n;
    });
    const nn: NoteBox[] = [];
    for (const t of noteT.current) {
      const bb = where(find(t.t));
      if (bb) nn.push({ x: bb.x - t.pad, y: bb.y - t.pad, w: bb.w + t.pad * 2, h: bb.h + t.pad * 2, label: t.label, side: t.side, tone: t.tone });
    }
    setNotes((o) => {
      if (o.length !== nn.length) return nn;
      const same = o.every((a, i) => a.label === nn[i].label && Math.abs(a.x - nn[i].x) + Math.abs(a.y - nn[i].y) + Math.abs(a.w - nn[i].w) + Math.abs(a.h - nn[i].h) < 1);
      return same ? o : nn;
    });
  }, [where, find]);

  // pausable, cancellable clock
  const wait = useCallback((ms: number, run: number) => {
    const L = live.current;
    if (L.instant) return run === L.run ? Promise.resolve() : Promise.reject("stop");
    return new Promise<void>((res, rej) => {
      let left = ms, last = performance.now();
      const tick = (now: number) => {
        if (run !== L.run) return rej("stop");
        const dt = now - last;
        last = now;
        if (!L.paused && L.visible) {
          left -= dt;
          L.elapsed += dt;
        }
        if (left <= 0) res();
        else requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, []);

  const play = useCallback(
    async (from: number) => {
      const L = live.current;
      const run = ++L.run;
      const zMul = () => (L.s < 0.5 ? zoomPhone : 1);
      const frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const api: Api = {
        scene: async (sc) => {
          noteT.current = [];
          spotT.current = null;
          setNotes([]);
          setSpot(null);
          setScene(sc);
          setMount((m) => m + 1);
          await frames();
        },
        card: (on) => setCard(on),
        wait: (ms) => wait(ms, run),
        look: (t, z = 1, o = {}) => {
          const e = find(t);
          if (!e || z <= 1) {
            L.z = 1;
            setCam({ x: 0, y: 0, z: 1 });
            return;
          }
          const b = where(e);
          if (!b) return;
          const zz = Math.min(3.4, z * zMul());
          const vw = W / zz, vh = H / zz;
          const ax = o.ax ?? 0.5, ay = o.ay ?? 0.5;
          const xb = (o.xT && where(find(o.xT))) || b;
          const cx = xb.x + xb.w * ax, cy = b.y + b.h * ay;
          const x = Math.max(0, Math.min(W - vw, cx - vw * ax));
          const y = Math.max(0, Math.min(H - vh, cy - vh * ay));
          L.z = zz;
          setCam({ x, y, z: zz });
        },
        lookAt: (x, y, z) => {
          const zz = Math.min(3.4, z * zMul());
          L.z = zz;
          setCam({ x: Math.max(0, Math.min(W - W / zz, x)), y: Math.max(0, Math.min(H - H / zz, y)), z: zz });
        },
        spot: (t, pad = 6) => {
          spotT.current = t ? { t, pad } : null;
          measure();
        },
        note: (t, label, o = {}) => {
          noteT.current = [...noteT.current, { t, label, side: o.side ?? "left", tone: o.tone ?? "bad", pad: o.pad ?? 4 }];
          measure();
        },
        clear: () => {
          noteT.current = [];
          measure();
        },
        move: async (t, o = {}) => {
          const b = where(find(t));
          if (!b) return;
          const x = b.x + b.w * (o.dx ?? 0.5), y = b.y + b.h * (o.dy ?? 0.55);
          setCur((c) => {
            const d = Math.hypot(x - c.x, y - c.y);
            return { x, y, on: true, dur: Math.round(Math.min(1100, 420 + d * 0.9)) };
          });
          await wait(L.instant ? 0 : 950, run);
        },
        click: async (t, o) => {
          await api.move(t, o);
          setPress((p) => p + 1);
          await wait(160, run);
          find(t)?.click();
          await wait(220, run);
        },
        hide: () => setCur((c) => ({ ...c, on: false })),
      };

      const reset = () => {
        setCard(false);
        spotT.current = null;
        noteT.current = [];
        setSpot(null);
        setNotes([]);
      };

      // reset, then fast-forward silently to the chapter we're starting from
      L.instant = true;
      setInstant(true);
      reset();
      setCam({ x: 0, y: 0, z: 1 });
      L.z = 1;
      try {
        for (let i = 0; i < from; i++) await chapters[i].run(api);
      } catch {
        return;
      }
      reset();
      await frames();
      L.instant = false;
      setInstant(false);

      try {
        for (let i = from; ; i = (i + 1) % chapters.length) {
          if (i === 0 && i !== from) setCur((c) => ({ ...c, on: false }));
          L.elapsed = 0;
          setCh(i);
          await chapters[i].run(api);
          if (i === chapters.length - 1) {
            reset();
            setCam({ x: 0, y: 0, z: 1 });
            L.z = 1;
          }
        }
      } catch {
        /* stopped */
      }
    },
    [chapters, wait, where, find, measure, zoomPhone],
  );

  // progress bar for the current chapter; spotlight and callouts follow their targets
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      setProg(Math.min(1, live.current.elapsed / chapters[ch].dur));
      measure();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [ch, chapters, measure]);

  // start when first seen; pause while out of view
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let started = false;
    const io = new IntersectionObserver(
      ([e]) => {
        live.current.visible = e.isIntersecting;
        if (e.isIntersecting && !started) {
          started = true;
          if (reduce) {
            live.current.paused = true;
            setPaused(true);
            play(Math.min(2, chapters.length - 1));
          } else play(0);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      live.current.run++;
    };
  }, [play, chapters.length]);

  const toggle = () => {
    const L = live.current;
    if (L.paused) {
      L.paused = false;
      setPaused(false);
      play(ch); // the prototype may have been clicked; replay this chapter clean
    } else {
      L.paused = true;
      setPaused(true);
    }
  };
  const jump = useCallback(
    (i: number) => {
      live.current.paused = false;
      setPaused(false);
      play(i);
    },
    [play],
  );

  if (spot) lastSpot.current = spot;
  const zz = cam.z;
  const k = 1 / ((s || 1) * zz); // canvas px per screen px: keeps cursor and callouts one size on screen
  const curScale = ((live.current.s < 0.5 ? 17 : 21) / 22) * k;

  return (
    <div className={`fm ${className}${instant ? " fm-instant" : ""}${paused ? " fm-paused" : ""}`}>
      {head?.(ch, jump)}
      <div className="fm-frame" ref={frame} aria-label={label} role="img">
        <div
          className="fm-canvas"
          ref={canvas}
          style={{ transform: `scale(${s * zz}) translate(${-cam.x}px, ${-cam.y}px)`, visibility: s ? undefined : "hidden", transition: ready ? undefined : "none", ["--k" as string]: k }}
        >
          <div className="fm-app" inert={!paused || undefined}>
            {render(scene, mount)}
          </div>

          <div
            className={`fm-spot${spot ? " on" : ""}`}
            style={lastSpot.current ? { left: lastSpot.current.x, top: lastSpot.current.y, width: lastSpot.current.w, height: lastSpot.current.h } : undefined}
            aria-hidden="true"
          />

          {notes.map((n) => (
            <div key={n.label} className={`fm-note fm-${n.tone} fm-${n.side}`} style={{ left: n.x, top: n.y, width: n.w, height: n.h }} aria-hidden="true">
              <span>{n.label}</span>
            </div>
          ))}

          <div
            className={`fm-cur${cur.on && !paused ? " on" : ""}`}
            style={{ translate: `${cur.x}px ${cur.y}px`, scale: String(curScale), transitionDuration: `${cur.dur}ms, 1200ms, 300ms` }}
            aria-hidden="true"
          >
            <span key={press} className={press ? "fm-ripple" : undefined} />
            <svg key={`p${press}`} className={press ? "fm-press" : undefined} width="22" height="28" viewBox="0 0 22 28">
              <path d="M2 1.5v21.2l5.3-5 3.4 8 3.6-1.6-3.4-7.8h7.3L2 1.5Z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {endCard && (
          <div className={`fm-card fm-end${card ? " on" : ""}`} aria-hidden={!card}>
            {endCard}
          </div>
        )}

        {paused && <span className="fm-hint">Paused · click around the prototype</span>}
      </div>

      <div className="fm-bar">
        <button className="fm-pp" onClick={toggle} aria-label={paused ? "Play" : "Pause"}>
          {paused ? (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <rect x="2.5" y="1.5" width="2.4" height="9" rx=".6" fill="currentColor" />
              <rect x="7.1" y="1.5" width="2.4" height="9" rx=".6" fill="currentColor" />
            </svg>
          )}
        </button>
        <div className="fm-cap" aria-live="polite">
          <p key={ch}>
            {chapters[ch].tag && <em className="fm-tagl">{chapters[ch].tag}</em>}
            <b>{chapters[ch].cap}</b>
            <span>{chapters[ch].sub}</span>
          </p>
        </div>
        <span className="fm-n">
          {String(ch + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
        </span>
      </div>
      <div className="fm-segs">
        {chapters.map((c, i) => (
          <button key={i} onClick={() => jump(i)} aria-label={`Play from: ${c.cap}`}>
            <i style={{ transform: `scaleX(${i < ch ? 1 : i === ch ? prog : 0})` }} />
          </button>
        ))}
      </div>
    </div>
  );
}
