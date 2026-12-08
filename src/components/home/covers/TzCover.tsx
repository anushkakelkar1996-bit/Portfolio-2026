"use client";

import "@/components/gofundme/phone.css";
import { NOTE } from "@/components/therapize/Screens";
import { PhoneStage, useStory } from "./Story";

// Therapize: the practitioner side, in its brand green. The cover plays the
// hour after a session: today's list, the note with last time's "next time"
// carried in, then saved. Client names are illustrative.

// Beats: 0-2 today, 3-6 the note fills in, 7-9 saved.

const DAY = [
  { t: "11:30", who: "Olivia K.", s: "Note done", st: "" },
  { t: "5:00", who: "Emma S.", s: "Write note", st: "now" },
  { t: "7:00", who: "Jacob T.", s: "Next time: the new role", st: "" },
];

export function TzCover({ bg }: { bg: string }) {
  const [ref, beat] = useStory(10, 1100, 5);
  const screen = beat < 3 ? "day" : beat < 7 ? "note" : "done";

  return (
    <PhoneStage bg={bg} stageRef={ref}>
      <div className="gp tz" aria-hidden="true">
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
            <span className="tz-k soft2">Only you can see this note.</span>
            <span className={`tz-cta${beat === 6 ? " press" : ""}`}>Finish note</span>
          </div>

          <div className={`tz-pane done${screen === "done" ? " in" : ""}`}>
            <span className="tz-check">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 10.5l3.2 3.2L15 7" />
              </svg>
            </span>
            <b className="tz-h">Note saved</b>
            <span className="tz-k soft">&ldquo;Check in on the wind-down routine&rdquo; will be waiting before your next session.</span>
          </div>
        </div>
      </div>
    </PhoneStage>
  );
}
