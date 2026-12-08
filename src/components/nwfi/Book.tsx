"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, ReactNode, RefObject } from "react";
import { PLACES, REGIONS, regionOf } from "@/content/no-word-for-it/places";
import { Flow, stillFlow } from "./Flow";
import { pageTurn } from "./sfx";
import { hasAudio, speak, stopVoice } from "./voice";

export type Word = {
  id: string;
  word: string;
  script: string;
  language: string;
  place: string;
  literal: string;
  meaning: string;
  ambience: string;
  check?: string;
};

type PageKind =
  | { k: "cover" }
  | { k: "endpaper" }
  | { k: "title" }
  | { k: "light"; i: number }
  | { k: "text"; i: number }
  | { k: "colophon" }
  | { k: "end" };

type Turn = { dir: 1 | -1; from: number; fast: boolean };

const STRIPS = 10; // vertical slices of a turning leaf; together they bend
const BEND = 34; // degrees of curl at the middle of a turn
const SLOW = 820;
const FAST = 340;

// Strong ease-in-out: the leaf lifts, travels, and settles.
const ease = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

export function Book({ words }: { words: Word[] }) {
  const N = words.length;
  const LAST = N + 1;

  const [spread, setSpread] = useState(-1);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [size, setSize] = useState({ P: 420, H: 600, single: false, top: 80, bottom: 104 });
  const [panel, setPanel] = useState<null | "contents" | "tools">(null);
  const [sound, setSound] = useState(true);
  const [english, setEnglish] = useState(true);
  const [ink, setInk] = useState<{ spread: number; starts: number[] | null; meaning: boolean }>({
    spread: -2,
    starts: null,
    meaning: true,
  });
  const [copied, setCopied] = useState(false);
  // Which page the last leaf landed on, so its contents can pull into focus.
  const [landed, setLanded] = useState<{ n: number; side: "l" | "r" } | null>(null);

  const strips = useRef<(HTMLDivElement | null)[]>([]);
  const shadesF = useRef<(HTMLDivElement | null)[]>([]);
  const shadesB = useRef<(HTMLDivElement | null)[]>([]);
  const leafRef = useRef<HTMLDivElement>(null);
  const castRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const hold = useRef<0 | 1 | -1>(0);
  const pending = useRef<0 | 1 | -1>(0);
  const spreadRef = useRef(spread);
  const turning = useRef(false);
  const interacted = useRef(false);
  const ambience = useRef<HTMLAudioElement | null>(null);
  const reduced = useRef(false);
  const soundRef = useRef(sound);
  const rootRef = useRef<HTMLDivElement>(null);
  const tocRef = useRef<HTMLDivElement>(null);
  // The control that opened a panel, so Escape can hand focus back to it.
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    spreadRef.current = spread;
  }, [spread]);
  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  // Size the book to the room between the header and the control bar,
  // with the same margin above and below it.
  useLayoutEffect(() => {
    const fit = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const single = vw < 820;
      const ratio = 0.7;
      // The bar sits 24 (16 on a phone) from the bottom and the book keeps
      // the same distance clear of it. The top margin matches, so the book
      // sits in the true middle with the wordmark well clear above it.
      const bottom = single ? 16 + 44 + 16 : 24 + 44 + 24;
      const top = bottom;
      let H = Math.min(vh - top - bottom, 760);
      let P = H * ratio;
      const room = single ? vw - 32 : (vw - 112) / 2;
      if (P > room) {
        P = room;
        // A phone is tall and narrow: let the single page take the height,
        // up to a tall paperback shape, instead of floating in empty space.
        H = single ? Math.min(vh - top - bottom, P / 0.58) : P / ratio;
      }
      setSize({ P: Math.round(P), H: Math.round(H), single, top, bottom });
    };
    fit();
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // Open straight to a word when the link names one.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    const i = words.findIndex((w) => w.id === id);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the hash only exists in the browser
    if (i >= 0) setSpread(i + 1);
    try {
      const s = localStorage.getItem("nwfi-sound");
      if (s) setSound(s === "on");
      const e = localStorage.getItem("nwfi-english");
      if (e) setEnglish(e === "on");
    } catch {}
  }, [words]);

  const left = useCallback(
    (s: number): PageKind | null =>
      s <= -1 ? null : s === 0 ? { k: "endpaper" } : s === LAST ? { k: "colophon" } : { k: "light", i: s - 1 },
    [LAST],
  );
  const right = useCallback(
    (s: number): PageKind =>
      s <= -1 ? { k: "cover" } : s === 0 ? { k: "title" } : s === LAST ? { k: "end" } : { k: "text", i: s - 1 },
    [LAST],
  );

  // Draw one frame of the leaf. t runs 0 (flat on the right) to 1 (flat on the left).
  const frame = useCallback(
    (t: number, dir: 1 | -1, single: boolean) => {
      const e = ease(t);
      const theta = -180 * e;
      const bend = Math.sin(Math.PI * e) * BEND;
      const a = theta + (dir * bend) / 2;
      const step = (-dir * bend) / (STRIPS - 1);
      let total = 0;
      for (let i = 0; i < STRIPS; i++) {
        const ang = i === 0 ? a : step;
        total = i === 0 ? a : total + step;
        const el = strips.current[i];
        if (el) el.style.transform = `rotateY(${ang}deg)`;
        const c = Math.cos((total * Math.PI) / 180);
        const f = shadesF.current[i];
        const b = shadesB.current[i];
        if (f) f.style.opacity = String((1 - c) * 0.32);
        if (b) b.style.opacity = String((1 + c) * 0.22);
      }
      const lift = Math.sin(Math.PI * e);
      if (castRef.current) castRef.current.style.opacity = String(lift * 0.55);
      if (leafRef.current) {
        leafRef.current.style.opacity = single ? String(e < 0.6 ? 1 : 1 - (e - 0.6) / 0.4) : "1";
        // Blur follows speed: sharp at rest, smeared through the fast middle.
        leafRef.current.style.setProperty("--mb", `${(lift * lift * 7).toFixed(2)}px`);
      }
      // The page being uncovered comes into focus as the leaf leaves it.
      const under = dir === 1 ? rightRef.current : leftRef.current;
      const blur = dir === 1 ? (1 - e) * 3 : e * 3;
      if (under) under.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "";
    },
    [],
  );

  const go = useCallback(
    (dir: 1 | -1, fast = false) => {
      const from = spreadRef.current;
      const to = from + dir;
      if (to < -1 || to > LAST) return;
      interacted.current = true;
      if (turning.current) {
        pending.current = dir;
        return;
      }
      stopVoice();
      if (soundRef.current) pageTurn();
      if (reduced.current) {
        setSpread(to);
        return;
      }
      turning.current = true;
      setTurn({ dir, from, fast });
    },
    [LAST],
  );

  // Run a turn once its leaf is on screen.
  useLayoutEffect(() => {
    if (!turn) return;
    const { dir, fast } = turn;
    const D = fast ? FAST : SLOW;
    let start = 0;
    let raf = 0;
    frame(dir === 1 ? 0 : 1, dir, size.single);
    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / D);
      frame(dir === 1 ? p : 1 - p, dir, size.single);
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        if (rightRef.current) rightRef.current.style.filter = "";
        if (leftRef.current) leftRef.current.style.filter = "";
        turning.current = false;
        if (!fast) setLanded((l) => ({ n: (l?.n ?? 0) + 1, side: dir === 1 && !size.single ? "l" : "r" }));
        setSpread(turn.from + dir);
        setTurn(null);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [turn, frame, size.single]);

  // After a turn: keep flicking while an arrow is held, or play a queued turn.
  useEffect(() => {
    if (turn) return;
    if (hold.current) {
      const d = hold.current;
      const id = setTimeout(() => hold.current === d && go(d, true), 30);
      return () => clearTimeout(id);
    }
    if (pending.current) {
      const d = pending.current;
      pending.current = 0;
      go(d);
    }
  }, [turn, go]);

  // Settle on a spread: update the link, speak the word, bring in its place.
  useEffect(() => {
    if (turn) return;
    const w = spread >= 1 && spread <= N ? words[spread - 1] : null;
    history.replaceState(null, "", w ? `#${w.id}` : location.pathname);
    fadeAmbience(ambience, null);
    if (!w) return;
    const voice = sound && interacted.current && !hold.current;
    if (!voice) {
      setInk({ spread, starts: null, meaning: true });
      return;
    }
    setInk({ spread, starts: [], meaning: false });
    const place = PLACES[w.id];
    speak({
      id: w.id,
      text: w.script || w.word,
      meaning: w.meaning,
      lang: place?.lang ?? "en-GB",
      english,
      onLetters: (starts) => setInk((s) => (s.spread === spread ? { ...s, starts } : s)),
      onMeaning: () => setInk((s) => (s.spread === spread ? { ...s, meaning: true } : s)),
      onEnd: () => setInk((s) => (s.spread === spread ? { ...s, meaning: true } : s)),
    });
    hasAudio(w.id).then((ok) => {
      if (ok && spreadRef.current === spread) fadeAmbience(ambience, `/no-word-for-it/audio/${w.id}-ambience.mp3`);
    });
    // If the voice never starts, never leave the word invisible.
    const safety = setTimeout(
      () => setInk((s) => (s.spread === spread && s.starts?.length === 0 ? { ...s, starts: null, meaning: true } : s)),
      1600,
    );
    // Nor the meaning, if the voice never says it has finished.
    const late = setTimeout(() => setInk((s) => (s.spread === spread ? { ...s, meaning: true } : s)), 5000);
    return () => {
      clearTimeout(safety);
      clearTimeout(late);
    };
  }, [spread, turn, sound, english, words, N]);

  useEffect(() => () => {
    stopVoice();
    fadeAmbience(ambience, null);
  }, []);

  // Open or close a panel, remembering what opened it.
  const show = useCallback((next: null | "contents" | "tools", from?: HTMLElement | null) => {
    if (next) opener.current = from ?? (document.activeElement as HTMLElement | null);
    setPanel(next);
  }, []);
  const close = useCallback(() => {
    const back = opener.current;
    const inside = rootRef.current?.querySelector(".nw-panel")?.contains(document.activeElement);
    setPanel(null);
    if (inside && back?.isConnected) back.focus({ preventScroll: true });
  }, []);

  // Keyboard: arrows turn, C toggles the contents, Escape closes any panel.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el?.isContentEditable) return;
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Escape") close();
      else if ((e.key === "c" || e.key === "C") && !e.metaKey && !e.ctrlKey && !e.altKey) {
        // Only while the book is on screen, not from the landing above it.
        const r = rootRef.current?.getBoundingClientRect();
        if (!r || r.top > window.innerHeight / 2) return;
        e.preventDefault();
        if (panel === "contents") close();
        else show("contents", document.getElementById("nw-contents-btn"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, panel, show, close]);

  // When the contents open, centre the current word in the list and focus it.
  useEffect(() => {
    if (panel !== "contents") return;
    const list = tocRef.current;
    const cur = list?.querySelector<HTMLElement>('[aria-current="true"]') ?? list?.querySelector<HTMLElement>("button");
    if (!list || !cur) return;
    list.scrollTop = cur.offsetTop - list.clientHeight / 2 + cur.offsetHeight / 2;
    cur.focus({ preventScroll: true });
  }, [panel]);

  // Back to the landing: scroll to the top so the day plays back from night.
  const home = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setPanel(null);
    stopVoice();
    fadeAmbience(ambience, null);
    // Drop the word from the link so a reload up there starts at the landing.
    history.replaceState(null, "", location.pathname);
    window.scrollTo({ top: 0, behavior: reduced.current ? "auto" : "smooth" });
    // Close the book once it is out of sight, so coming back down opens on the cover.
    setTimeout(() => {
      setLanded(null);
      setSpread(-1);
    }, reduced.current ? 0 : 700);
  };

  const press = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    const dir = e.currentTarget.dataset.dir === "1" ? 1 : -1;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    go(dir);
    const id = window.setTimeout(() => (hold.current = dir), 380);
    const up = () => {
      clearTimeout(id);
      hold.current = 0;
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const jump = (s: number) => {
    interacted.current = true;
    stopVoice();
    setPanel(null);
    setSpread(s);
  };

  const toggle = (key: "sound" | "english") => {
    const next = key === "sound" ? !sound : !english;
    (key === "sound" ? setSound : setEnglish)(next);
    try {
      localStorage.setItem(`nwfi-${key}`, next ? "on" : "off");
    } catch {}
    if (key === "sound" && !next) {
      stopVoice();
      fadeAmbience(ambience, null);
    }
  };

  // What sits where right now.
  const t = turn;
  const leftStatic = t ? (t.dir === 1 ? left(t.from) : left(t.from - 1)) : left(spread);
  const rightStatic = t ? (t.dir === 1 ? right(t.from + 1) : right(t.from)) : right(spread);
  const leafFront = t ? (t.dir === 1 ? right(t.from) : right(t.from - 1)) : null;
  const leafBack = t ? (t.dir === 1 ? left(t.from + 1) : left(t.from)) : null;
  const target = t ? t.from + t.dir : spread;
  const closed = target === -1;
  const { P, H, single } = size;

  const page = (p: PageKind | null, still: boolean) =>
    p ? (
      <PageView
        p={p}
        words={words}
        N={N}
        still={still}
        ink={!still && p.k === "text" && ink.spread === p.i + 1 ? ink : null}
        onReplay={() => {
          if (p.k !== "text") return;
          interacted.current = true;
          const w = words[p.i];
          const sp = p.i + 1;
          setInk({ spread: sp, starts: [], meaning: false });
          setTimeout(() => setInk((s) => (s.spread === sp ? { ...s, starts: s.starts?.length ? s.starts : null, meaning: true } : s)), 5000);
          speak({
            id: w.id,
            text: w.script || w.word,
            meaning: w.meaning,
            lang: PLACES[w.id]?.lang ?? "en-GB",
            english,
            onLetters: (starts) => setInk((s) => (s.spread === sp ? { ...s, starts } : s)),
            onMeaning: () => setInk((s) => (s.spread === sp ? { ...s, meaning: true } : s)),
            onEnd: () => setInk((s) => (s.spread === sp ? { ...s, meaning: true } : s)),
          });
        }}
        onBegin={() => go(1)}
        onRestart={() => jump(0)}
      />
    ) : null;

  const label =
    spread === -1 ? "Cover" : spread === 0 ? "Introduction" : spread === LAST ? "About this book" : words[spread - 1].word;
  const count = spread >= 1 && spread <= N ? `${spread} of ${N}` : "";

  const strip = (i: number): ReactNode =>
    i >= STRIPS ? null : (
      <div
        className="nw-strip"
        ref={(el) => {
          strips.current[i] = el;
        }}
        style={{ width: P / STRIPS, left: i === 0 ? 0 : P / STRIPS }}
      >
        <div className="nw-face" style={{ width: P / STRIPS + 1 }}>
          <div className="nw-face-in" style={{ width: P, left: -i * (P / STRIPS) }}>
            {page(leafFront, true)}
          </div>
          <div className="nw-shade" ref={(el) => { shadesF.current[i] = el; }} />
        </div>
        <div className="nw-face nw-back" style={{ width: P / STRIPS + 1, left: -1 }}>
          <div className="nw-face-in" style={{ width: P, left: -(STRIPS - 1 - i) * (P / STRIPS) }}>
            {single ? <div className="nw-page-bg" /> : page(leafBack, true)}
          </div>
          <div className="nw-shade" ref={(el) => { shadesB.current[i] = el; }} />
        </div>
        {strip(i + 1)}
      </div>
    );

  return (
    <div className={`nw ${single ? "nw-single" : ""}`} ref={rootRef}>
      <header className="nw-head">
        <a className="nw-mark" href="/no-word-for-it" onClick={home} aria-label="No Word For It, back to the start">
          No Word For It
        </a>
        <a className="nw-mark nw-back" href="/#projects">
          <span aria-hidden="true">←</span>&nbsp;Portfolio
        </a>
      </header>

      <div className="nw-stage" style={{ paddingTop: size.top, paddingBottom: size.bottom }}>
        <div
          className={`nw-book ${closed ? "is-closed" : ""}`}
          style={{
            width: single ? P : P * 2,
            height: H,
            transform: !single && closed ? `translateX(${-P / 2}px)` : "none",
            transitionDuration: `${t ? (t.fast ? FAST : SLOW) : 0}ms`,
            ["--P" as string]: `${P}px`,
          }}
        >
          <div className="nw-shadow" />
          {!single && (
            <div
              key={landed?.side === "l" ? `l${landed.n}` : "l"}
              className={`nw-slot nw-left ${landed?.side === "l" ? "is-landing" : ""}`}
              ref={leftRef} onClick={() => go(-1)}>
              {page(leftStatic, false)}
            </div>
          )}
          <div
            key={landed?.side === "r" ? `r${landed.n}` : "r"}
            className={`nw-slot nw-right ${landed?.side === "r" ? "is-landing" : ""}`}
            ref={rightRef} onClick={(e) => (e.target as HTMLElement).closest("button") || go(1)}>
            {page(rightStatic, false)}
          </div>
          <div className="nw-cast" ref={castRef} />
          {t && (
            <div className="nw-leaf" ref={leafRef}>
              {strip(0)}
            </div>
          )}
        </div>
      </div>

      <nav className="nw-bar" aria-label="Book">
        <button
          type="button"
          id="nw-contents-btn"
          className="nw-tool"
          aria-label="Contents"
          aria-expanded={panel === "contents"}
          aria-controls="nw-contents"
          aria-keyshortcuts="C"
          title="Contents (C)"
          onClick={(e) => (panel === "contents" ? close() : show("contents", e.currentTarget))}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 4h7.5M5.5 8h7.5M5.5 12h7.5M2.5 4h.5M2.5 8h.5M2.5 12h.5" /></svg>
          <span>Contents</span>
        </button>
        <span className="nw-rule" aria-hidden="true" />
        <button
          type="button"
          className="nw-arrow"
          aria-label="Previous page, hold to flick"
          disabled={spread === -1 && !t}
          data-dir="-1"
          onPointerDown={press}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
        </button>
        <button
          type="button"
          className="nw-label"
          aria-label={`${label}${count ? `, ${count}` : ""}. Open contents`}
          onClick={(e) => (panel === "contents" ? close() : show("contents", e.currentTarget))}
        >
          <span className="nw-label-w">{label}</span>
          {count && <span className="nw-count">{count}</span>}
        </button>
        <button
          type="button"
          className="nw-arrow"
          aria-label="Next page, hold to flick"
          disabled={spread === LAST && !t}
          data-dir="1"
          onPointerDown={press}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
        </button>
        <span className="nw-rule" aria-hidden="true" />
        <button
          type="button"
          className="nw-tool"
          aria-label="Settings"
          aria-expanded={panel === "tools"}
          onClick={(e) => (panel === "tools" ? close() : show("tools", e.currentTarget))}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 5h6M11.5 5h2M2.5 11h2M7.5 11h6" /><circle cx="10" cy="5" r="1.5" /><circle cx="6" cy="11" r="1.5" /></svg>
          <span>Settings</span>
        </button>

        {panel === "contents" && (
          <div className="nw-panel nw-panel-toc" id="nw-contents" role="dialog" aria-label="Contents">
            <div className="nw-panel-head">
              <span>Contents</span>
              <button type="button" className="nw-x" aria-label="Close" onClick={close}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" /></svg>
              </button>
            </div>
            <div className="nw-toc" ref={tocRef}>
              {REGIONS.map((region) => {
                const inRegion = words.map((w, i) => ({ w, i })).filter(({ w }) => regionOf(w.place) === region);
                if (!inRegion.length) return null;
                return (
                  <section key={region} aria-labelledby={`nw-r-${region.replace(/\W+/g, "-")}`}>
                    <h3 className="nw-toc-h" id={`nw-r-${region.replace(/\W+/g, "-")}`}>
                      <span>{region}</span>
                      <span className="nw-toc-c">{inRegion.length}</span>
                    </h3>
                    <ol>
                      {inRegion.map(({ w, i }) => (
                        <li key={w.id}>
                          <button type="button" aria-current={spread === i + 1} onClick={() => jump(i + 1)}>
                            <span className="nw-toc-n">{i + 1}</span>
                            <span className="nw-toc-w">{w.word}</span>
                            <span className="nw-toc-p">{w.place}</span>
                          </button>
                        </li>
                      ))}
                    </ol>
                  </section>
                );
              })}
            </div>
          </div>
        )}

        {panel === "tools" && (
          <div className="nw-panel" role="dialog" aria-label="Settings">
            <div className="nw-panel-head">
              <span>Settings</span>
              <button type="button" className="nw-x" aria-label="Close" onClick={close}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" /></svg>
              </button>
            </div>
            <div className="nw-settings">
              <Toggle label="Speak each word" on={sound} onChange={() => toggle("sound")} />
              <Toggle label="Read the meaning in English" on={english} onChange={() => toggle("english")} />
              <button
                type="button"
                className="nw-row-btn"
                onClick={() => {
                  navigator.clipboard
                    ?.writeText(location.href)
                    .then(() => {
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1600);
                    })
                    .catch(() => {});
                }}
              >
                {copied ? "Link copied" : "Copy link to this page"}
              </button>
              <p className="nw-note">Use ← and → to turn, and hold an arrow to flick through. Press C for the contents.</p>
            </div>
          </div>
        )}
      </nav>

      <p className="nw-corner nw-corner-l">Collected and designed by Anushka Kelkar</p>
      <p className="nw-corner nw-corner-r">Voices by ElevenLabs</p>

      <section className="sr-only" aria-label="All words as text">
        <h2>No Word For It</h2>
        <ol>
          {words.map((w) => (
            <li key={w.id} lang={PLACES[w.id]?.lang}>
              {w.word}
              {w.script ? ` (${w.script})` : ""}, {w.language}, {w.place}: {w.meaning}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: () => void }) {
  return (
    <button type="button" className="nw-toggle" role="switch" aria-checked={on} onClick={onChange}>
      <span>{label}</span>
      <span className="nw-switch" aria-hidden="true" />
    </button>
  );
}

function PageView({
  p,
  words,
  N,
  still,
  ink,
  onReplay,
  onBegin,
  onRestart,
}: {
  p: PageKind;
  words: Word[];
  N: number;
  still: boolean;
  ink: { starts: number[] | null; meaning: boolean } | null;
  onReplay: () => void;
  onBegin: () => void;
  onRestart: () => void;
}) {
  if (p.k === "cover")
    return (
      <div className="nw-page nw-cover">
        <p className="nw-cover-t">No Word For It</p>
        {/* A plate tipped onto the cloth, like an old travel book. */}
        <div className="nw-cover-plate">
          <Flow index={51} live={!still} />
        </div>
        <p className="nw-cover-d">Fifty words the rest of the world never needed, said in the voice of each place.</p>
        <div className="nw-cover-foot">
          <span>Fifty words</span>
          <span>Spoken aloud</span>
        </div>
      </div>
    );

  if (p.k === "endpaper")
    return (
      <div className="nw-page nw-endpaper">
        <p>For the feelings we keep having and never had a word for.</p>
      </div>
    );

  if (p.k === "title")
    return (
      <div className="nw-page nw-title">
        <p className="nw-title-t">Fifty words, fifty places</p>
        <p className="nw-title-d">
          Fifty words that never made it into English, from fifty places. Turn a page and each one is spoken in its own
          language, then explained.
        </p>
        {!still && (
          <button type="button" className="nw-begin" onClick={onBegin}>
            Turn the page
          </button>
        )}
        <p className="nw-title-n">Sound on, if you can.</p>
      </div>
    );

  if (p.k === "light") {
    const w = words[p.i];
    return (
      <div className="nw-page nw-light">
        <div className="nw-photo">
          <Flow index={p.i} live={!still} />
        </div>
        <p className="nw-caption">{w.place}</p>
      </div>
    );
  }

  if (p.k === "text") {
    const w = words[p.i];
    const place = PLACES[w.id];
    const letters = [...w.word];
    const spoken = [...(w.script || w.word)].length;
    const starts = ink?.starts;
    const waiting = !!ink && starts !== null && starts !== undefined && starts.length === 0;
    const size = Math.min(64, Math.max(30, 560 / Math.max(letters.length, 6)));
    return (
      <div className="nw-page nw-text">
        <div className="nw-band" style={{ background: stillFlow(p.i) }} />
        <div className="nw-text-top">
          <span className="nw-text-place">{w.place}</span>
          <span className="nw-num">
            {String(p.i + 1).padStart(2, "0")} / {N}
          </span>
        </div>
        <div className="nw-text-mid">
          {w.script && (
            <p className="nw-script" lang={place?.lang}>
              {w.script}
            </p>
          )}
          <p className="nw-word" style={{ fontSize: `calc(${size / 420} * var(--P))` }} aria-label={w.word}>
            {letters.map((ch, j) => {
              const at = starts && starts.length ? starts[Math.min(starts.length - 1, Math.floor((j * spoken) / letters.length))] : 0;
              const hidden = waiting;
              return (
                <span
                  key={j}
                  aria-hidden="true"
                  className={hidden ? "is-hidden" : starts && starts.length ? "is-ink" : ""}
                  style={starts && starts.length ? { transitionDelay: `${at}s` } : undefined}
                >
                  {ch}
                </span>
              );
            })}
          </p>
          <p className="nw-lang">
            {w.language}
            {w.literal ? `, literally “${w.literal.replace(/ · /g, ", ")}”` : ""}
          </p>
          <p className={`nw-meaning ${ink && !ink.meaning ? "is-waiting" : ""}`}>{w.meaning}</p>
        </div>
        <div className="nw-text-foot">
          {!still && (
            <button type="button" className="nw-play" aria-label={`Hear ${w.word}`} onClick={onReplay}>
              <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" /></svg>
            </button>
          )}
          <span>{still ? "" : "Hear it again"}</span>
        </div>
      </div>
    );
  }

  if (p.k === "colophon")
    return (
      <div className="nw-page nw-colophon">
        <p className="nw-colo-t">About this book</p>
        <p>
          Words gathered from dictionaries, writers and native speakers. Each meaning is an approximation; that is
          rather the point.
        </p>
        <p>Every word is spoken by one ElevenLabs voice, in its own language, then in English.</p>
        <p>Set in EB Garamond and Hanken Grotesk. Corrections from native speakers are very welcome.</p>
      </div>
    );

  return (
    <div className="nw-page nw-end">
      <p>That was fifty.</p>
      {!still && (
        <button type="button" className="nw-begin" onClick={onRestart}>
          Start again
        </button>
      )}
      <a className="nw-home" href="/#projects">
        Back to the portfolio
      </a>
    </div>
  );
}

// Fade one place's ambience out and the next one in. Missing files stay silent.
function fadeAmbience(ref: RefObject<HTMLAudioElement | null>, src: string | null) {
  const old = ref.current;
  if (old) {
    const o = old;
    const id = setInterval(() => {
      o.volume = Math.max(0, o.volume - 0.02);
      if (o.volume <= 0) {
        clearInterval(id);
        o.pause();
      }
    }, 40);
  }
  ref.current = null;
  if (!src) return;
  const a = new Audio(src);
  a.loop = true;
  a.volume = 0;
  ref.current = a;
  a.play()
    .then(() => {
      const id = setInterval(() => {
        if (ref.current !== a) return clearInterval(id);
        a.volume = Math.min(0.16, a.volume + 0.006);
        if (a.volume >= 0.16) clearInterval(id);
      }, 40);
    })
    .catch(() => {});
}
