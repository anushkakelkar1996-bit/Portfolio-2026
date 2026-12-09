"use client";

import { useEffect, useRef } from "react";
import "@/components/gofundme/phone.css";
import { NOTE } from "@/components/therapize/Screens";
import { Reel, useReel, type Shot } from "./Reel";

// Therapize: web-first, with a mobile companion, like the case. The web
// workspace sits behind: today's sessions with their note status. In front,
// the phone writes Emma's note between sessions. As the phone fills the note
// in, her row on the web goes Due -> Writing -> Done: one note, two screens.
// Client names are illustrative.

// Beats: 0-2 the phone shows today, 3-6 the note fills in, 7-9 saved.

const ROWS = [
  { t: "9:00", who: "Maya R.", kind: "Follow-up", st: "done" },
  { t: "11:30", who: "Olivia K.", kind: "Follow-up", st: "done" },
  { t: "5:00", who: "Emma S.", kind: "Session 6", st: "live" },
  { t: "7:00", who: "Jacob T.", kind: "Intake", st: "next" },
];

const DAY = [
  { t: "11:30", who: "Olivia K.", s: "Note done", st: "" },
  { t: "5:00", who: "Emma S.", s: "Write note", st: "now" },
  { t: "7:00", who: "Jacob T.", s: "Next time: the new role", st: "" },
];

// The scene is drawn at 540px wide and scaled to fit its card.
const W = 540;

// A slow camera follows the note: the web day, the phone note filling in,
// Emma's row turning Done, then the case's result.
const SHOTS: Shot[] = [
  { ms: 1100, beat: 0, cam: [32, 50, 1.06] },
  { ms: 1100, beat: 1 },
  { ms: 1100, beat: 2, cam: [78, 45, 1.08] },
  { ms: 1100, beat: 3, cam: [80, 50, 1.1] },
  { ms: 1100, beat: 4 },
  { ms: 1100, beat: 5, cam: [80, 60, 1.1] },
  { ms: 1100, beat: 6 },
  { ms: 1300, beat: 7, cam: [34, 62, 1.1] },
  { ms: 1300, beat: 8, cam: [50, 50, 1.04], chip: { big: "12 min", small: "saved on every note" } },
  { ms: 2200, beat: 9, cam: [50, 50, 1], chip: { big: "78%", small: "ran their full practice here" } },
];

export function TzCover({ bg }: { bg: string }) {
  const reel = useReel(SHOTS, 5);
  const { ref, beat } = reel;
  const scene = useRef<HTMLDivElement>(null);
  const screen = beat < 3 ? "day" : beat < 7 ? "note" : "done";
  const emma = beat < 3 ? "due" : beat < 7 ? "writing" : "done";

  useEffect(() => {
    const host = ref.current;
    const el = scene.current;
    if (!host || !el) return;
    const fit = () => el.style.setProperty("--k", String(Math.min(1.15, host.clientWidth / W)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    return () => ro.disconnect();
  }, [ref]);

  return (
    <Reel reel={reel} shots={SHOTS} bg={bg} className="tzw">
      <div className="stage">
        <div ref={scene} className="tzw-scene" aria-hidden="true">
          {/* ---------- web workspace ---------- */}
          <div className="tzw-win">
            <div className="tzw-bar">
              <i />
              <i />
              <i />
              <span>app.therapize.com/today</span>
            </div>
            <div className="tzw-body">
              <div className="tzw-nav">
                <span className="tz-mark" />
                <i className="on" />
                <i />
                <i />
                <i />
              </div>
              <div className="tzw-main">
                <div className="tzw-hd">
                  <b>Today</b>
                  <small>4 sessions · {emma === "done" ? "all notes done" : "1 note due"}</small>
                </div>
                <div className="tzw-th">
                  <span>Time</span>
                  <span>Client</span>
                  <span>Note</span>
                </div>
                {ROWS.map((r) => {
                  const st = r.st === "live" ? emma : r.st;
                  return (
                    <div key={r.who} className={`tzw-tr${r.st === "live" ? " live" : ""}${r.st === "live" && beat === 7 ? " flash" : ""}`}>
                      <span className="tzw-t">{r.t}</span>
                      <span className="tzw-who">
                        <b>{r.who}</b>
                        <small>{r.kind}</small>
                      </span>
                      <span className={`tzw-st ${st}`}>
                        {st === "writing" && <i />}
                        {{ done: "Done", due: "Due", writing: "Writing", next: "Upcoming" }[st]}
                      </span>
                    </div>
                  );
                })}
                <div className="tzw-carry">
                  <small>Before Jacob at 7:00</small>
                  Plan carried from his intake form
                </div>
              </div>
            </div>
          </div>

          {/* ---------- phone ---------- */}
          <div className="tzw-ph">
            <div className="gp tz">
              <div className="gp-sc">
                <div className="gp-isl" />
                <div className="gp-sb">
                  <span>5:52</span>
                  <span>•••</span>
                </div>
                <div className="tz-hd">
                  <span className="tz-mark" />
                  therapize
                </div>

                <div className={`tz-pane${screen === "day" ? " in" : ""}`}>
                  <b className="tz-h">Today</b>
                  {DAY.map((d) => (
                    <div key={d.who} className={`tz-ses ${d.st}${d.st && beat === 2 ? " press" : ""}`}>
                      <small>{d.t}</small>
                      <b>{d.who}</b>
                      <small>{d.s}</small>
                    </div>
                  ))}
                </div>

                <div className={`tz-pane${screen === "note" ? " in" : ""}`}>
                  <span className="tz-k">Session ended · Emma S.</span>
                  <div className="tz-carry">
                    <small>Next time, from session 5</small>
                    Try a 10-minute wind-down before bed.
                  </div>
                  {NOTE.map((p, i) => (
                    <div key={p.k} className="tz-f">
                      <small>{p.k}</small>
                      <span className={`tz-line${beat >= 3 + i ? "" : " off"}`}>{p.v}</span>
                    </div>
                  ))}
                  <span className={`tz-cta${beat === 6 ? " press" : ""}`}>Finish note</span>
                </div>

                <div className={`tz-pane done${screen === "done" ? " in" : ""}`}>
                  <span className="tz-check">
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 10.5l3.2 3.2L15 7" />
                    </svg>
                  </span>
                  <b className="tz-h">Note saved</b>
                  <span className="tz-k soft">Synced to your workspace. &ldquo;Check in on the wind-down routine&rdquo; will be waiting next session.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reel>
  );
}
