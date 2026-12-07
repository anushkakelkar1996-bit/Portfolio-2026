"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Fin } from "./Fin";
import "./film.css";

// The case-study film: the real Business Financing prototype, driven by a
// scripted cursor. Every click is a real click on the prototype, so the film
// can never drift from the screens. A camera eases in on what matters, a
// spotlight dims the rest, and one plain caption explains each beat.
// Pauses out of view; when paused, the prototype is live to click around.

const W = 1440;
const H = 1000;

type Scene = "before" | "ship";
type Card = "title" | "end" | null;
type Cam = { x: number; y: number; z: number };
type Box = { x: number; y: number; w: number; h: number } | null;

type Api = {
  scene: (s: Scene) => Promise<void>;
  card: (c: Card) => void;
  wait: (ms: number) => Promise<void>;
  look: (t: Target | null, z?: number, o?: { ax?: number; ay?: number }) => void;
  lookAt: (x: number, y: number, z: number) => void;
  spot: (t: Target | null, pad?: number) => void;
  move: (t: Target, o?: { dx?: number; dy?: number }) => Promise<void>;
  click: (t: Target, o?: { dx?: number; dy?: number }) => Promise<void>;
  hide: () => void;
};
type Target = () => HTMLElement | null | undefined;

const CHAPTERS: { cap: string; sub: string; dur: number; run: (a: Api) => Promise<void> }[] = [
  {
    cap: "Pros were filing tickets just to understand their offers",
    sub: "So we used HCP AI to explain financing inside Housecall Pro.",
    dur: 4200,
    run: async (a) => {
      await a.scene("before");
      a.card("title");
      await a.wait(4200);
      a.card(null);
    },
  },
  {
    cap: "Before: a separate page for each offer",
    sub: "63% of financing tickets asked what an offer meant or which one to pick.",
    dur: 8600,
    run: async (a) => {
      await a.wait(700);
      await a.click(nav("Stripe offer"));
      a.lookAt(24, 36, 1.2);
      a.spot(price, 10);
      await a.wait(1500);
      await a.click(nav("Pipe offer"));
      a.spot(price, 10);
      await a.wait(1500);
      await a.click(nav("Fundbox offer"));
      a.spot(price, 10);
      await a.wait(1700);
      a.spot(null);
      a.look(null);
      await a.wait(600);
    },
  },
  {
    cap: "Financing shows up on the job that needs it",
    sub: "$8,400 in materials before the customer pays. All three offers cover it.",
    dur: 8200,
    run: async (a) => {
      await a.scene("ship");
      await a.wait(500);
      a.look(ctx, 1.55, { ay: 0.4 });
      a.spot(ctx, 8);
      await a.wait(1600);
      await a.click(btn("Why am I seeing this?"));
      await a.wait(400);
      a.spot(ctx, 8);
      await a.wait(2000);
      await a.click(btn("Compare your 3 offers"));
      a.spot(null);
      a.look(null);
      await a.wait(900);
    },
  },
  {
    cap: "Every offer side by side, in dollars",
    sub: "Total cost, how you pay back and how long, on one page.",
    dur: 7400,
    run: async (a) => {
      await a.wait(600);
      a.look(table, 1.38);
      await a.wait(900);
      a.spot(col(2), 6);
      await a.wait(2200);
      a.spot(cheap, 4);
      await a.move(cheap, { dx: 0.9 });
      await a.wait(2000);
      a.spot(null);
      await a.wait(400);
    },
  },
  {
    cap: "And what a slow week means for each",
    sub: "Pipe pays less when sales dip. Fundbox takes the same amount every week.",
    dur: 5600,
    run: async (a) => {
      a.look(table, 1.6, { ax: 0.85 });
      await a.wait(800);
      a.spot(col(5), 6);
      await a.move(col(5), { dy: 0.6 });
      await a.wait(3400);
      a.spot(null);
      a.look(null);
      await a.wait(600);
    },
  },
  {
    cap: "HCP AI shows what its summary used",
    sub: "Pros check the numbers instead of taking the AI's word for it.",
    dur: 6800,
    run: async (a) => {
      a.look(summary, 1.22, { ay: 0.3 });
      await a.wait(700);
      await a.click(btn("Why this summary?"));
      await a.wait(500);
      a.look(summary, 1.22, { ay: 0.5 });
      a.spot(summary, 6);
      await a.wait(3200);
      a.spot(null);
      await a.click(btn("Hide why"));
      a.look(null);
      await a.wait(700);
    },
  },
  {
    cap: "HCP AI answers what Pros used to file tickets about",
    sub: "Totals and sources in plain words. It won't pick an offer or apply for you.",
    dur: 11800,
    run: async (a) => {
      await a.click(btn("Ask HCP AI"));
      await a.wait(700);
      a.look(ask("Which offer costs less for me?"), 1.5, { ax: 1, ay: 0.6 });
      await a.wait(500);
      await a.click(ask("Which offer costs less for me?"));
      await a.wait(1300);
      a.look(answer, 1.5, { ax: 1, ay: 0.5 });
      a.spot(answer, 8);
      await a.wait(3200);
      a.spot(null);
      await a.click(ask("Can you apply for me?"));
      await a.wait(1200);
      a.look(answer, 1.5, { ax: 1, ay: 0.5 });
      a.spot(answer, 8);
      await a.wait(3000);
      a.spot(null);
    },
  },
  {
    cap: "Before the hand-off, Pros see what gets shared",
    sub: "No surprises on the partner's site. Abandoned hand-offs fell 38%.",
    dur: 9800,
    run: async (a) => {
      await a.click(btn("Open Fundbox offer"));
      a.look(null);
      await a.wait(1500);
      await a.click(btn("Continue to Fundbox"));
      await a.wait(600);
      a.look(modal, 1.6);
      a.spot(modal, 0);
      await a.wait(3400);
      await a.click(btn("Share and continue"));
      a.spot(null);
      a.look(null);
      await a.wait(1600);
      a.hide();
    },
  },
  {
    cap: "Fewer tickets, fewer Pros dropping off",
    sub: "2.4× more eligible Pros viewed an offer. 31% more started one with a partner.",
    dur: 6400,
    run: async (a) => {
      a.card("end");
      await a.wait(6400);
    },
  },
];

// ---------- targets, all found inside the prototype ----------
let ROOT: HTMLElement | null = null;
const all = (sel: string) => [...(ROOT?.querySelectorAll<HTMLElement>(sel) ?? [])];
const txt = (e: Element) => (e.textContent || "").trim();
const btn = (t: string): Target => () => all("button").find((e) => txt(e) === t);
const ask = (t: string): Target => () => all("button.fx-ask").find((e) => txt(e) === t);
const nav = (t: string): Target => () => all(".fx-ni").find((e) => txt(e) === t);
const up = (e: HTMLElement | null | undefined, sel: string) => (e?.closest(sel) as HTMLElement | null) ?? null;
const price: Target = () => {
  // the before page's pricing card: the first card under the title
  const h = all(".fx-main .fx-card")[0];
  return h;
};
const ctx: Target = () => up(btn("Compare your 3 offers")(), ".fx-card");
const summary: Target = () => up(btn("Why this summary?")() ?? btn("Hide why")(), ".fx-card");
const table: Target = () => up(all("button").filter((e) => txt(e) === "View offer")[0], ".fx-tbl");
const rows = () => [...(table()?.querySelectorAll<HTMLElement>(":scope > .fx-tr") ?? [])];
// a column, measured from the header cell down to the last row
const col = (i: number): Target => () => {
  const r = rows();
  if (!r.length) return null;
  const top = r[0].children[i] as HTMLElement, bot = r[r.length - 1].children[i] as HTMLElement;
  return span(top, bot);
};
const cheap: Target = () => {
  const r = rows();
  return r.length ? (r[r.length - 1].children[2] as HTMLElement) : null;
};
const panel: Target = () => up(ask("Which offer costs less for me?")() ?? all("button.fx-ask")[0], "aside,.fx-ai,[class*='fx-ai']") ?? all("button.fx-ask")[0]?.parentElement?.parentElement;
const answer: Target = () => {
  const p = panel();
  if (!p) return null;
  const bubbles = [...p.querySelectorAll<HTMLElement>("div")].filter((d) => d.style.background === "rgb(245, 245, 245)" || d.style.backgroundColor === "rgb(245, 245, 245)");
  return bubbles[bubbles.length - 1] ?? null;
};
const modal: Target = () => up(btn("Share and continue")(), "[role='dialog'],.fx-modal,.fx-card");

// A fake element that spans two cells, so a column can be spotlit.
function span(a: HTMLElement, b: HTMLElement) {
  const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
  const fake = { getBoundingClientRect: () => new DOMRect(Math.min(ra.left, rb.left), ra.top, Math.max(ra.width, rb.width), rb.bottom - ra.top), click() {} };
  return fake as unknown as HTMLElement;
}

// ---------- the player ----------
export function Film() {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0);
  const [ready, setReady] = useState(false);
  const [scene, setScene] = useState<Scene>("before");
  const [mount, setMount] = useState(0);
  const [card, setCard] = useState<Card>(null);
  const [cam, setCam] = useState<Cam>({ x: 0, y: 0, z: 1 });
  const [spot, setSpot] = useState<Box>(null);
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

  // canvas coordinates of an element, whatever the camera is doing
  const where = useCallback((e: HTMLElement): Box => {
    const c = canvas.current;
    if (!c || !e) return null;
    const k = new DOMMatrix(getComputedStyle(c).transform).a || 1;
    const cr = c.getBoundingClientRect(), r = e.getBoundingClientRect();
    return { x: (r.left - cr.left) / k, y: (r.top - cr.top) / k, w: r.width / k, h: r.height / k };
  }, []);

  const lastSpot = useRef<Box>(null);
  const spotT = useRef<{ t: Target; pad: number } | null>(null);
  const measureSpot = useCallback(() => {
    const st = spotT.current;
    const e = st?.t();
    const b = e ? where(e) : null;
    const pad = st?.pad ?? 0;
    const n: Box = b ? { x: b.x - pad, y: b.y - pad, w: b.w + pad * 2, h: b.h + pad * 2 } : null;
    setSpot((o) => {
      if (!o || !n) return o === n ? o : n;
      const same = Math.abs(o.x - n.x) + Math.abs(o.y - n.y) + Math.abs(o.w - n.w) + Math.abs(o.h - n.h) < 1;
      return same ? o : n;
    });
  }, [where]);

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
      ROOT = canvas.current;
      const zMul = () => (L.s < 0.5 ? 1.9 : 1);
      const api: Api = {
        scene: async (sc) => {
          setScene(sc);
          setMount((m) => m + 1);
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          ROOT = canvas.current;
        },
        card: (c) => setCard(c),
        wait: (ms) => wait(ms, run),
        look: (t, z = 1, o = {}) => {
          const e = t?.();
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
          const cx = b.x + b.w * ax, cy = b.y + b.h * ay;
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
          measureSpot();
        },
        move: async (t, o = {}) => {
          const e = t();
          const b = e ? where(e) : null;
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
          t()?.click();
          await wait(220, run);
        },
        hide: () => setCur((c) => ({ ...c, on: false })),
      };

      // reset, then fast-forward silently to the chapter we're starting from
      L.instant = true;
      setInstant(true);
      setCard(null);
      spotT.current = null;
      setSpot(null);
      setCam({ x: 0, y: 0, z: 1 });
      L.z = 1;
      try {
        for (let i = 0; i < from; i++) await CHAPTERS[i].run(api);
      } catch {
        return;
      }
      setCard(null);
      spotT.current = null;
      setSpot(null);
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      L.instant = false;
      setInstant(false);

      try {
        for (let i = from; ; i = (i + 1) % CHAPTERS.length) {
          if (i === 0 && i !== from) {
            setCur((c) => ({ ...c, on: false }));
          }
          L.elapsed = 0;
          setCh(i);
          await CHAPTERS[i].run(api);
          if (i === CHAPTERS.length - 1) {
            setCard(null);
            setCam({ x: 0, y: 0, z: 1 });
            L.z = 1;
          }
        }
      } catch {
        /* stopped */
      }
    },
    [wait, where, measureSpot],
  );

  // progress bar for the current chapter; the spotlight follows its target
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      setProg(Math.min(1, live.current.elapsed / CHAPTERS[ch].dur));
      measureSpot();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [ch, measureSpot]);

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
            play(3);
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
  }, [play]);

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
  const jump = (i: number) => {
    live.current.paused = false;
    setPaused(false);
    play(i);
  };

  if (spot) lastSpot.current = spot;
  const zz = cam.z;
  const curScale = (live.current.s < 0.5 ? 17 : 21) / 22 / ((s || 1) * zz);

  return (
    <div className={`fm${instant ? " fm-instant" : ""}${paused ? " fm-paused" : ""}`}>
      <div className="fm-frame" ref={frame} aria-label="A walkthrough of the Business Financing redesign" role="img">
        <div
          className="fm-canvas"
          ref={canvas}
          style={{ transform: `scale(${s * zz}) translate(${-cam.x}px, ${-cam.y}px)`, visibility: s ? undefined : "hidden", transition: ready ? undefined : "none" }}
        >
          <div className="fm-app" inert={!paused || undefined}>
            {scene === "before" ? <Fin key={`b${mount}`} variant="before" /> : <Fin key={`s${mount}`} variant="ship" scenario="eligible" start="job" />}
          </div>

          <div
            className={`fm-spot${spot ? " on" : ""}`}
            style={lastSpot.current ? { left: lastSpot.current.x, top: lastSpot.current.y, width: lastSpot.current.w, height: lastSpot.current.h } : undefined}
            aria-hidden="true"
          />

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

        <div className={`fm-card fm-title${card === "title" ? " on" : ""}`} aria-hidden={card !== "title"}>
          <span className="fm-k">
            <i />
            Housecall Pro · 2025
          </span>
          <h3>Pros couldn&rsquo;t tell which financing offer to&nbsp;take</h3>
          <p>So they filed support tickets, or gave up. We used HCP AI to explain every offer in dollars.</p>
        </div>

        <div className={`fm-card fm-end${card === "end" ? " on" : ""}`} aria-hidden={card !== "end"}>
          <span className="fm-k">
            <i />
            Live for every Pro on Payments
          </span>
          <b className="fm-big">−46%</b>
          <p>Financing help tickets per 1,000 eligible Pros, eight weeks after launch against the eight before.</p>
        </div>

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
            <b>{CHAPTERS[ch].cap}</b>
            <span>{CHAPTERS[ch].sub}</span>
          </p>
        </div>
        <span className="fm-n">
          {String(ch + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}
        </span>
      </div>
      <div className="fm-segs">
        {CHAPTERS.map((c, i) => (
          <button key={i} onClick={() => jump(i)} aria-label={`Play from: ${c.cap}`}>
            <i style={{ transform: `scaleX(${i < ch ? 1 : i === ch ? prog : 0})` }} />
          </button>
        ))}
      </div>
    </div>
  );
}

