"use client";

// Animated and interactive Therapize screens: the hero film, a tappable
// prototype and four interaction loops. Loops run only while on screen and
// rest on their final frame when reduced motion is on.

import { useEffect, useRef, useState } from "react";
import { NOTE } from "./Screens";
import { IcBack, IcCheck, StatusBar, TabBar } from "./Icons";
import { AppShell } from "./Web";

function useLoop(durations: number[], rest = durations.length - 1) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const key = durations.join(",");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setI(rest);
      return;
    }
    const d = key.split(",").map(Number);
    let cur = 0;
    let t: number | undefined;
    const tick = () => {
      cur = (cur + 1) % d.length;
      setI(cur);
      t = window.setTimeout(tick, d[cur]);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        window.clearTimeout(t);
        if (e.isIntersecting) t = window.setTimeout(tick, d[cur]);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, [key, rest]);
  return [ref, i] as const;
}

/* ---------- hero: one note, start to finish, on the desktop ---------- */

const HERO_T = [1500, 1300, 1400, 1400, 1400, 1500, 900, 1300, 2600];

export function HeroFilm() {
  const [ref, s] = useLoop(HERO_T, 7);
  const lines = Math.max(0, Math.min(3, s - 1));
  const riya = s >= 8 ? ["Note done", "done"] : s >= 1 ? ["Writing note", "now"] : ["Session ended", "now"];
  return (
    <div ref={ref} className="hf-wrap">
    <AppShell
      nav="Today"
      crumbs={["Today", "Emma S.", "Session 6"]}
      className="tzd hf"
      label="Animated: a practitioner opens Emma's note after a session, the last plan is already in place, three prompts fill in, a line is sent to the client and the note is finished"
    >
      <div className="tzd-body">
        <aside className="tzd-day">
          <span className="tzd-k">Today</span>
          {[
            ["9:00 am", "Ethan M.", "Note done", "done"],
            ["11:30 am", "Olivia K.", "Note done", "done"],
            ["5:00 pm", "Emma S.", riya[0], riya[1]],
            ["7:00 pm", "Jacob T.", "Next time: the new role", "next"],
          ].map(([t, w, l, st]) => (
            <div key={w} className={`tzd-ses ${st}`}>
              <span className="tzd-t">{t}</span>
              <b>{w}</b>
              <small key={l} className="hf-fade">
                {l}
              </small>
            </div>
          ))}
        </aside>

        <article className="tzd-note">
          <header>
            <div>
              <b>Emma S.</b>
              <small>Session 6 · Tue, 5:00 pm · 50 min</small>
            </div>
            <span className="tzd-priv">Only you can see this</span>
          </header>
          <div className={`tzd-carry hf-in${s >= 1 ? " on" : ""}`}>
            <small>Next time, from session 5</small>
            Try a 10-minute wind-down before bed.
          </div>
          {NOTE.map((p, j) => (
            <div key={p.k} className={`tzd-f${j === lines - 1 && s <= 4 ? " focus" : ""}`}>
              <small>{p.k}</small>
              <p>{j < lines ? <span key={`${p.k}${s > 8}`} className="hf-type">{p.v}</span> : <span className="hf-ph">Add a line</span>}</p>
            </div>
          ))}
          <div className={`tzd-share hf-in${s >= 5 ? " on" : ""}`}>
            <span className={`tzd-sw${s >= 5 ? " on" : ""}`}>
              <span />
            </span>
            <span>
              <b>Send Emma something</b>
              <small>The wind-down audio we tried today</small>
            </span>
          </div>
          <footer>
            <small key={s >= 7 ? "a" : s >= 6 ? "b" : "c"} className="hf-fade">
              {s >= 7 ? "Saved just now" : s >= 6 ? "Saving…" : s >= 2 ? "Saved" : "Session ended 5:50 pm"}
            </small>
            <span className={`tzd-btn${s === 7 ? " press" : ""}`}>Finish note</span>
          </footer>
          {s >= 8 && <div className="hf-toast">Note finished · Plan set for session 7</div>}
        </article>

        <aside className="tzd-ctx">
          <span className="tzd-k">Emma&rsquo;s sessions</span>
          {[
            ["Session 5", "Tue 7 Mar", "Try a 10-minute wind-down before bed."],
            ["Session 4", "Tue 28 Feb", "Talk about the calls home."],
            ["Session 3", "Tue 21 Feb", "Notice when the worry starts."],
          ].map(([n, d, x], j) => (
            <div key={n} className={`tzd-past${j === 0 && s >= 1 && s < 3 ? " lit" : ""}`}>
              <span>
                <b>{n}</b>
                <small>{d}</small>
              </span>
              <p>{x}</p>
            </div>
          ))}
        </aside>
      </div>
    </AppShell>
    </div>
  );
}

/* ---------- tappable prototype ---------- */

type Scr = "today" | "note" | "line" | "done";

export function ProtoPhone() {
  const [scr, setScr] = useState<Scr>("today");
  const [filled, setFilled] = useState<boolean[]>([false, false, false]);
  const [line, setLine] = useState(false);
  const [riyaDone, setEmmaDone] = useState(false);
  const n = filled.filter(Boolean).length;
  const reset = () => {
    setScr("today");
    setFilled([false, false, false]);
    setLine(false);
    setEmmaDone(false);
  };

  return (
    <div className="pp">
      <div className="mp pp-phone">
        <div className={`mp-sc pp-sc ${scr}`}>
          <StatusBar t="5:52" />
          {scr === "today" && (
            <div className="pp-v" key="today">
              <div className="mp-top">
                <span className="tz-wm">therapize.</span>
                <span>Tue 14 Mar</span>
              </div>
              <b className="mp-h">Today</b>
              <small className="mx-sum">{riyaDone ? "All notes done" : "1 note due"}</small>
              <div className="mp-row">
                <small>11:30</small>
                <b>Olivia K.</b>
                <i className="done">Done</i>
              </div>
              {riyaDone ? (
                <div className="mp-row">
                  <small>5:00</small>
                  <b>Emma S.</b>
                  <i className="done">Done</i>
                </div>
              ) : (
                <button type="button" className="mp-row on pp-hot" onClick={() => setScr("note")}>
                  <small>5:00</small>
                  <b>Emma S.</b>
                  <i className="due">Write note</i>
                </button>
              )}
              <div className="mp-row col">
                <span>
                  <small>7:00</small>
                  <b>Jacob T.</b>
                </span>
                <div className="mp-carry">
                  <small>Next time, from session 3</small>
                  Talk about the new role.
                </div>
              </div>
              <TabBar on="today" />
            </div>
          )}

          {(scr === "note" || scr === "line") && (
            <div className="pp-v" key="note">
              <div className="mp-top">
                <button type="button" onClick={() => setScr("today")}><span className="mp-back"><IcBack s={18} />Today</span></button>
                <span className={n ? "on" : ""}>{n ? "Saved" : ""}</span>
              </div>
              <div className="mp-who">
                <small>Session 6 · Tue, 5:00 pm</small>
                <b>Emma S.</b>
              </div>
              <div className="mp-carry pp-drop">
                <small>Next time, from session 5</small>
                Try a 10-minute wind-down before bed.
              </div>
              {NOTE.map((p, j) => (
                <button
                  type="button"
                  key={p.k}
                  className={`mp-card pp-card${filled[j] ? "" : " hot"}`}
                  onClick={() => setFilled((f) => f.map((v, k) => (k === j ? true : v)))}
                >
                  <small>{p.k}</small>
                  {filled[j] ? <span className="hf-type">{p.v}</span> : <span className="ph">Tap to write</span>}
                </button>
              ))}
              {line ? (
                <div className="ca-send">
                  <small>Sent to Emma</small>
                  Here&rsquo;s the wind-down audio.
                </div>
              ) : (
                <button type="button" className="mx-ghost pp-ghost" onClick={() => setScr("line")}>
                  + Send Emma something
                </button>
              )}
              <button type="button" className="mp-cta" disabled={!n} onClick={() => setScr("done")}>
                Finish note
              </button>
            </div>
          )}

          {scr === "line" && (
            <div className="pp-dim">
              <div className="mp-sheet pp-sheet">
                <span className="grab" />
                <b>Send Emma something</b>
                <small>Written separately from your note. Emma sees only this.</small>
                <div className="mp-card focus">
                  <small>Message</small>
                  <span>Here&rsquo;s the wind-down audio we tried today.</span>
                </div>
                <div className="mp-btns">
                  <button type="button" onClick={() => setScr("note")}>
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="pri"
                    onClick={() => {
                      setLine(true);
                      setScr("note");
                    }}
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          )}

          {scr === "done" && (
            <div className="pp-v" key="done">
              <div className="mx-done">
                <i><IcCheck s={20} /></i>
                <b>Note finished</b>
                <span>
                  {filled[2]
                    ? "“Check in on the wind-down routine” will open Emma’s next session."
                    : "Add a Next time line so the next session starts where this one ended."}
                </span>
              </div>
              <button
                type="button"
                className="mp-cta"
                onClick={() => {
                  setEmmaDone(true);
                  setScr("today");
                }}
              >
                Back to Today
              </button>
            </div>
          )}
          <i className="mp-home" />
        </div>
      </div>
      <div className="pp-side">
        <small>Try it</small>
        <ol>
          <li className={scr !== "today" || riyaDone ? "ok" : ""}>Open Emma&rsquo;s note from Today</li>
          <li className={n ? "ok" : ""}>Tap a prompt to write it</li>
          <li className={line ? "ok" : ""}>Send Emma something, separately</li>
          <li className={riyaDone ? "ok" : ""}>Finish the note</li>
        </ol>
        <button type="button" className="pp-reset" onClick={reset}>
          Start again
        </button>
      </div>
    </div>
  );
}

/* ---------- interaction loops ---------- */

function LoopPhone({ children, tone = "soft", r, tb }: { children: React.ReactNode; tone?: string; r: React.Ref<HTMLDivElement>; tb?: boolean }) {
  return (
    <div ref={r} className={`mp ${tone}${tb ? " has-tb" : ""}`} aria-hidden="true">
      <div className="mp-sc">
        <StatusBar />
        {children}
        {tb && <TabBar on="today" />}
        <i className="mp-home" />
      </div>
    </div>
  );
}

/** The plan from last session settles into the note as it opens. */
export function CarryLoop() {
  const [r, s] = useLoop([900, 1300, 1300, 1800]);
  return (
    <LoopPhone r={r}>
      <div className="mp-top">
        <span className="mp-back"><IcBack s={18} />Today</span>
        <span />
      </div>
      <div className="mp-who">
        <small>Session 6 · just ended</small>
        <b>Emma S.</b>
      </div>
      <div className={`mp-carry lp-drop${s >= 1 ? " on" : ""}${s === 3 ? " glow" : ""}`}>
        <small>Next time, from session 5</small>
        Try a 10-minute wind-down before bed.
      </div>
      <div className={`mp-card lp-rise${s >= 2 ? " on" : ""}`}>
        <small>What we worked on</small>
        <span className="ph">Add a line</span>
      </div>
      <div className={`mp-card lp-rise d2${s >= 2 ? " on" : ""}`}>
        <small>What I noticed</small>
        <span className="ph">Add a line</span>
      </div>
      <div className={`mp-card lp-rise d3${s >= 2 ? " on" : ""}`}>
        <small>Next time</small>
        <span className="ph">Add a line</span>
      </div>
    </LoopPhone>
  );
}

/** Empty prompts fold away when the note is finished. */
export function CollapseLoop() {
  const [r, s] = useLoop([1600, 500, 1000, 1800]);
  return (
    <LoopPhone r={r}>
      <div className="mp-top">
        <span className="mp-back"><IcBack s={18} />Today</span>
        <span className="on">Saved</span>
      </div>
      <div className="mp-who">
        <small>Session 6</small>
        <b>Emma S.</b>
      </div>
      <div className="mp-card">
        <small>What we worked on</small>
        <span>Her move, and the calls home.</span>
      </div>
      <div className={`lp-fold${s >= 2 ? " shut" : ""}`}>
        <div className="mp-card">
          <small>What I noticed</small>
          <span className="ph">Add a line</span>
        </div>
      </div>
      <div className="mp-card">
        <small>Next time</small>
        <span>Check in on the wind-down.</span>
      </div>
      <span className={`mp-cta${s === 1 ? " press" : ""}`}>{s >= 2 ? "Note finished" : "Finish note"}</span>
    </LoopPhone>
  );
}

/** Autosave states, including no connection. */
export function SaveLoop() {
  const [r, s] = useLoop([1300, 800, 1400, 1600, 1600]);
  const st = [
    ["", "Editing"],
    ["", "Saving…"],
    ["on", "Saved"],
    ["warn", "On this phone"],
    ["on", "Synced"],
  ][s];
  return (
    <LoopPhone r={r}>
      <div className="mp-top">
        <span className="mp-back"><IcBack s={18} />Today</span>
        <span key={st[1]} className={`lp-st ${st[0]}`}>
          {st[1]}
        </span>
      </div>
      {s === 3 && <div className="mx-off lp-pop">No connection. Saved on this phone.</div>}
      <div className="mp-who">
        <small>Session 6</small>
        <b>Emma S.</b>
      </div>
      <div className="mp-card focus">
        <small>What I noticed</small>
        <span>
          Calmer than last week{s >= 1 ? ". Sleep is still patchy." : ""}
          {s === 0 && <i className="caret" />}
        </span>
      </div>
      <div className="mp-card">
        <small>Next time</small>
        <span className="ph">Add a line</span>
      </div>
    </LoopPhone>
  );
}

/** Today counts down as notes are finished. */
export function StatusLoop() {
  const [r, s] = useLoop([1400, 1200, 1200, 1200, 2000]);
  const neha = s >= 2 ? "done" : s >= 1 ? "w" : "due";
  const riya = s >= 4 ? "done" : s >= 3 ? "w" : "due";
  const lab = { due: "Note due", w: "Writing", done: "Done" } as const;
  const left = (neha !== "done" ? 1 : 0) + (riya !== "done" ? 1 : 0);
  return (
    <LoopPhone r={r} tb>
      <div className="mp-top">
        <span className="tz-wm">therapize.</span>
        <span>Tue 14 Mar</span>
      </div>
      <b className="mp-h">Today</b>
      <small key={left} className="mx-sum hf-fade">
        {left ? `${left} note${left > 1 ? "s" : ""} due` : "All notes done"}
      </small>
      <div className="mp-row">
        <small>9:00</small>
        <b>Ethan M.</b>
        <i className="lp-chip done">Done</i>
      </div>
      <div className={`mp-row${neha === "w" ? " on" : ""}`}>
        <small>11:30</small>
        <b>Olivia K.</b>
        <i className={`lp-chip ${neha}`}>{lab[neha]}</i>
      </div>
      <div className={`mp-row${riya === "w" ? " on" : ""}`}>
        <small>5:00</small>
        <b>Emma S.</b>
        <i className={`lp-chip ${riya}`}>{lab[riya]}</i>
      </div>
      <div className="mp-row">
        <small>7:00</small>
        <b>Jacob T.</b>
        <i />
      </div>
    </LoopPhone>
  );
}
