"use client";

// Next-release clinical work on the Therapize case: symptom check-ins, a
// safety review, treatment goals, supervisor co-sign and clinical note
// formats. Designed as prototypes; names, scores and text are illustrative.

import { useState } from "react";
import { IcCheck, IcPlus } from "./Icons";
import { Mini, Top, Who } from "./Reviews";

/* ---------- 1. symptom check-ins ---------- */

const SCALES = {
  phq: {
    name: "PHQ-9",
    what: "Depression",
    max: 27,
    v: [16, 15, 13, 14, 11, 9],
    bands: [[0, "Minimal"], [5, "Mild"], [10, "Moderate"], [15, "Mod. severe"], [20, "Severe"]] as [number, string][],
  },
  gad: {
    name: "GAD-7",
    what: "Anxiety",
    max: 21,
    v: [13, 12, 12, 10, 9, 7],
    bands: [[0, "Minimal"], [5, "Mild"], [10, "Moderate"], [15, "Severe"]] as [number, string][],
  },
};
type ScaleK = keyof typeof SCALES;
const band = (k: ScaleK, n: number) => [...SCALES[k].bands].reverse().find(([m]) => n >= m)![1];

export function ClientCheckin() {
  return (
    <Mini>
      <Top l="‹ Emma’s app" r="2 of 9" />
      <div className="cl-prog">
        <i style={{ width: "22%" }} />
      </div>
      <small>Over the last 2 weeks, how often have you been bothered by:</small>
      <b className="cl-qq">Feeling down, depressed, or hopeless</b>
      {["Not at all", "Several days", "More than half the days", "Nearly every day"].map((o, i) => (
        <div key={o} className={`mx-opt${i === 1 ? " on" : ""}`}>
          {o}
        </div>
      ))}
      <small className="mx-priv">Your answers go to Dr. Ellis before Tuesday&rsquo;s session.</small>
    </Mini>
  );
}

export function NoteCheckin() {
  return (
    <Mini tone="soft">
      <Top l="‹ Today" r="Draft saved" rOn />
      <Who k="Session 6 · Tue, 5:00 pm" />
      <div className="cl-sum">
        <span>
          <small>PHQ-9</small>
          <b>9</b>
          <i>Mild · −2</i>
        </span>
        <span>
          <small>GAD-7</small>
          <b>7</b>
          <i>Mild · −2</i>
        </span>
      </div>
      <div className="mp-carry">
        <small>Next time, from session 5</small>
        Try a 10-minute wind-down before bed.
      </div>
      <div className="mp-card">
        <small>What we worked on</small>
        <span className="ph">Add a line</span>
      </div>
    </Mini>
  );
}

export function CheckinPanel() {
  const [k, setK] = useState<ScaleK>("phq");
  const [sel, setSel] = useState(5);
  const s = SCALES[k];
  const W = 460;
  const H = 190;
  const x = (i: number) => 28 + (i * (W - 48)) / 5;
  const y = (n: number) => 12 + (1 - n / s.max) * (H - 36);
  const d = s.v.map((n, i) => `${i ? "L" : "M"}${x(i)},${y(n)}`).join(" ");
  const cur = s.v[sel];
  const prev = sel ? s.v[sel - 1] : null;

  return (
    <div className="tzd cl-panel">
      <div className="tzd-bar">
        <span className="tzd-logo">
                    Emma S. · Check-ins
        </span>
        <span className="cl-tabs" role="tablist" aria-label="Questionnaire">
          {(Object.keys(SCALES) as ScaleK[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={k === key}
              className={k === key ? "on" : ""}
              onClick={() => {
                setK(key);
                setSel(5);
              }}
            >
              {SCALES[key].name}
            </button>
          ))}
        </span>
      </div>
      <div className="cl-body">
        <div className="cl-chart">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${s.name} scores across six sessions, from ${s.v[0]} to ${s.v[5]}`}>
            {s.bands.map(([m, l], i) => {
              const top = i + 1 < s.bands.length ? s.bands[i + 1][0] : s.max;
              return (
                <g key={l}>
                  <rect x={20} y={y(top)} width={W - 28} height={y(m) - y(top)} className={`cl-b b${i}`} />
                  <text x={W - 10} y={y(top) + 11} textAnchor="end" className="cl-bl">
                    {l}
                  </text>
                </g>
              );
            })}
            <path key={k} d={d} className="cl-line" pathLength={1} />
            {s.v.map((n, i) => (
              <g key={i} onMouseEnter={() => setSel(i)} onClick={() => setSel(i)} className="cl-pt">
                <circle cx={x(i)} cy={y(n)} r={14} fill="transparent" />
                <circle cx={x(i)} cy={y(n)} r={i === sel ? 5.5 : 3.5} className={i === sel ? "on" : ""} />
                <text x={x(i)} y={H - 4} textAnchor="middle" className="cl-ax">
                  S{i + 1}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <aside className="cl-side">
          <small>
            {s.name} · {s.what} · session {sel + 1}
          </small>
          <b key={`${k}${sel}`} className="hf-fade">
            {cur}
            <span>/ {s.max}</span>
          </b>
          <span className="cl-band">{band(k, cur)}</span>
          {prev !== null && (
            <span className={`cl-delta ${cur <= prev ? "down" : "up"}`}>
              {cur <= prev ? "↓" : "↑"} {Math.abs(cur - prev)} since session {sel}
            </span>
          )}
          <div className="cl-kv">
            <small>Since starting</small>
            {s.v[0] - s.v[5]} points lower over 6 sessions
          </div>
          <div className="cl-kv">
            <small>Completed</small>Mon 13 Mar, 8:12 pm, in Emma&rsquo;s app
          </div>
          {k === "phq" && (
            <div className="cl-kv">
              <small>Question 9</small>Several days · reviewed by Dr. Ellis
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

/* ---------- 2. safety review ---------- */

const SAFE_STEPS = ["Flagged before signing", "Clinician’s judgment", "Safety plan", "Follow-up", "Recorded"];

export function SafetyFlow() {
  const [st, setSt] = useState(0);
  const [risk, setRisk] = useState<"Low" | "Moderate" | "High">("Moderate");
  const [uk, setUk] = useState(false);
  const [todo, setTodo] = useState([true, true, false]);
  const next = () => setSt((n) => Math.min(4, n + 1));

  return (
    <div className="pp">
      <div className="mp pp-phone sf" aria-live="polite">
        <div className="mp-sc pp-sc">
          {st === 0 && (
            <div className="pp-v" key="0">
              <Top l="‹ Today" r="Saved" rOn />
              <Who k="Session 6 · Tue, 5:00 pm" />
              <div className="sf-flag">
                <small>Check-in answer to review</small>
                <b>Emma answered &ldquo;several days&rdquo; to question 9 on Monday.</b>
                <span>Thoughts that she would be better off dead, or of hurting herself.</span>
                <button type="button" onClick={next}>
                  Review now
                </button>
              </div>
              <div className="mp-card">
                <small>What we worked on</small>
                <span>Her move to Chicago, and the calls home.</span>
              </div>
              <span className="mp-cta off">Review 1 item to sign</span>
            </div>
          )}

          {st === 1 && (
            <div className="pp-v" key="1">
              <Top l="‹ Note" r="1 of 3" />
              <b className="mp-h">Safety review</b>
              <small>Did you talk about this with Emma today?</small>
              <div className="sf-seg">
                <span className="on">Yes</span>
                <span>Not yet</span>
              </div>
              <small>Your assessment</small>
              {(["Low", "Moderate", "High"] as const).map((r) => (
                <button type="button" key={r} className={`mx-opt sf-r${risk === r ? " on" : ""}`} onClick={() => setRisk(r)}>
                  <b>{r}</b>
                  <small>
                    {r === "Low" ? "Passive thoughts, no plan or intent" : r === "Moderate" ? "Recurring thoughts, no plan" : "Plan, intent or recent attempt"}
                  </small>
                </button>
              ))}
              <small className="sf-help">Therapize never scores risk. This is your judgment, recorded as you write it.</small>
              <button type="button" className="mp-cta" onClick={next}>
                Continue
              </button>
            </div>
          )}

          {st === 2 && (
            <div className="pp-v" key="2">
              <Top l="‹ Back" r="2 of 3" />
              <b className="mp-h">Safety plan</b>
              {[
                ["Warning signs", "Lying awake after the Sunday calls"],
                ["What helps", "Wind-down audio, a walk with her roommate"],
                ["People to contact", "Roommate Jess, sister Claire"],
              ].map(([kk, v]) => (
                <div key={kk} className="mp-card">
                  <small>{kk}</small>
                  <span>{v}</span>
                </div>
              ))}
              <div className="sf-line">
                <small>Crisis line · Emma is in {uk ? "London, UK" : "Illinois, US"}</small>
                <b>{uk ? "Samaritans · 116 123" : "988 Suicide & Crisis Lifeline"}</b>
                <button type="button" onClick={() => setUk((u) => !u)}>
                  Preview {uk ? "US" : "UK"}
                </button>
              </div>
              <button type="button" className="mp-cta" onClick={next}>
                Continue
              </button>
            </div>
          )}

          {st === 3 && (
            <div className="pp-v" key="3">
              <Top l="‹ Back" r="3 of 3" />
              <b className="mp-h">Follow-up</b>
              {risk === "High" && (
                <div className="sf-hi">
                  <b>Follow your practice&rsquo;s emergency protocol</b>
                  <span>Your protocol and local emergency number are one tap away.</span>
                </div>
              )}
              {["Send Emma her safety plan", "Check in within 48 hours", "Share after-hours support"].map((t, i) => (
                <button
                  type="button"
                  key={t}
                  className="mx-check sf-c"
                  onClick={() => setTodo((a) => a.map((v, j) => (j === i ? !v : v)))}
                >
                  <i className={todo[i] ? "on" : ""} />
                  {t}
                </button>
              ))}
              <small className="sf-help">The plan goes to Emma on its own. Your note stays private.</small>
              <button type="button" className="mp-cta" onClick={next}>
                Save review
              </button>
            </div>
          )}

          {st === 4 && (
            <div className="pp-v" key="4">
              <Top l="‹ Today" r="Saved" rOn />
              <Who k="Session 6 · Tue, 5:00 pm" />
              <div className="sf-done">
                <small>Safety review · 6:04 pm</small>
                <b>{risk} · discussed in session</b>
                <span>
                  Plan {todo[0] ? "sent to Emma" : "saved"}
                  {todo[1] ? " · check-in Thu" : ""}
                </span>
              </div>
              <div className="mp-card">
                <small>What we worked on</small>
                <span>Her move to Chicago, and the calls home.</span>
              </div>
              <button type="button" className="mp-cta" onClick={() => setSt(0)}>
                Sign note
              </button>
              <small className="mx-priv">Added to the note&rsquo;s history.</small>
            </div>
          )}
        </div>
      </div>
      <div className="pp-side">
        <small>Tap through</small>
        <ol className="sf-steps">
          {SAFE_STEPS.map((t, i) => (
            <li key={t} className={i < st ? "ok" : i === st ? "now" : ""}>
              <button type="button" onClick={() => setSt(i)}>
                {t}
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="pp-reset" onClick={() => setSt(0)}>
          Start again
        </button>
      </div>
    </div>
  );
}

/* ---------- 3. treatment goals ---------- */

const GOALS = [
  { t: "Sleep", d: "A steady wind-down routine, 5 nights a week", past: [0, 0, 1, 0, 1] },
  { t: "Family", d: "Sunday calls home feel manageable", past: [1, 1, 0, 1, 1] },
  { t: "Work", d: "Settle into the new role without dread", past: [1, 0, 1, 1, 0] },
];

export function GoalsBoard() {
  const [on, setOn] = useState([true, true, false]);
  return (
    <div className="gb">
      <div className="gb-note">
        <small>Session 6 · in the note</small>
        <b>What did we work on?</b>
        <div className="gb-chips">
          {GOALS.map((g, i) => (
            <button
              type="button"
              key={g.t}
              aria-pressed={on[i]}
              className={on[i] ? "on" : ""}
              onClick={() => setOn((a) => a.map((v, j) => (j === i ? !v : v)))}
            >
              {on[i] ? <IcCheck s={14} /> : <IcPlus s={14} />}
              {g.t}
            </button>
          ))}
        </div>
        <div className="mp-card">
          <small>What we worked on</small>
          <span>Her move to Chicago, and the calls home.</span>
        </div>
        <small className="gb-hint">Tap a goal to tag it. The plan updates.</small>
      </div>
      <div className="gb-plan">
        <header>
          <b>Treatment plan · Emma S.</b>
          <span>Started 10 Jan · review due in 12 days</span>
        </header>
        {GOALS.map((g, i) => {
          const all = [...g.past, on[i] ? 1 : 0];
          const n = all.filter(Boolean).length;
          return (
            <div key={g.t} className="gb-g">
              <div>
                <b>{g.t}</b>
                <small>{g.d}</small>
              </div>
              <span className="gb-dots" aria-label={`Worked on in ${n} of 6 sessions`}>
                {all.map((v, j) => (
                  <i key={j} className={`${v ? "on" : ""}${j === 5 ? " now" : ""}`} />
                ))}
              </span>
              <span key={n} className="gb-n hf-fade">
                {n} of 6
              </span>
            </div>
          );
        })}
        <div className="gb-rev">
          <span>
            <b>90-day review</b>
            <small>Goals, check-in trend and notes, on one page</small>
          </span>
          <i>Start review</i>
        </div>
      </div>
    </div>
  );
}

/* ---------- 4. supervisor co-sign ---------- */

const COSIGN = [
  { s: "Draft", who: "Jordan Lee, LPC-A", t: "Tue 5:52 pm", e: "Started the note" },
  { s: "Signed", who: "Jordan Lee, LPC-A", t: "Tue 6:05 pm", e: "Signed and sent for co-sign" },
  { s: "Review", who: "Dr. A. Ellis, LPC-S", t: "Wed 9:10 am", e: "Commented on What I noticed" },
  { s: "Revised", who: "Jordan Lee, LPC-A", t: "Wed 9:40 am", e: "Edited What I noticed" },
  { s: "Locked", who: "Dr. A. Ellis, LPC-S", t: "Wed 10:02 am", e: "Co-signed. Note locked" },
];

export function CoSign() {
  const [st, setSt] = useState(1);
  const sup = st === 2 || st === 4;
  return (
    <div className="tzd cs2">
      <div className="tzd-bar">
        <span className="tzd-logo">
          <span className="tz-wm">therapize.</span>
        </span>
        <span className="cs2-steps">
          {COSIGN.map((c, i) => (
            <button type="button" key={c.s} className={i === st ? "on" : i < st ? "ok" : ""} onClick={() => setSt(i)}>
              {c.s}
            </button>
          ))}
        </span>
        <span className="tzd-date">Viewing as {sup ? "supervisor" : "associate"}</span>
      </div>
      <div className="cs2-body">
        <article className={`cs2-note${st === 4 ? " locked" : ""}`}>
          <header>
            <div>
              <b>Marcus D.</b>
              <small>Session 3 · Tue, 5:00 pm · written by Jordan Lee, LPC-A</small>
            </div>
            <span className={`cs2-st s${st}`}>
              {["Draft", "Awaiting co-sign", "In review", "Awaiting co-sign", "Co-signed · locked"][st]}
            </span>
          </header>
          <div className="tzd-f">
            <small>What we worked on</small>
            <p>Conflict with his manager, and how he shuts down in meetings.</p>
          </div>
          <div className={`tzd-f cs2-target${st === 2 ? " ring" : ""}${st >= 3 ? " edited" : ""}`}>
            <small>What I noticed</small>
            <p>
              More open than last week. PHQ-9 up 3 points.
              {st >= 3 && <span className="cs2-add"> He links it to sleeping 5 hours since the reorg.</span>}
            </p>
            {st === 2 && (
              <div className="cs2-cmt">
                <b>Dr. Ellis</b>
                Add what he said about sleep, so the PHQ-9 change has context.
              </div>
            )}
          </div>
          <div className="tzd-f">
            <small>Next time</small>
            <p>Practise one sentence to say in the Thursday meeting.</p>
          </div>
          <footer>
            {st === 4 ? (
              <small>Locked. Later updates are added as dated notes.</small>
            ) : (
              <small>{sup ? "Your comments are visible to Jordan only." : "Your supervisor will be notified."}</small>
            )}
            <button type="button" className="tzd-btn" onClick={() => setSt((n) => (n === 4 ? 0 : n + 1))}>
              {["Sign and send", "Open as supervisor", "Send back", "Re-sign", "Start again"][st]}
            </button>
          </footer>
        </article>
        <aside className="cs2-log">
          <span className="tzd-k">History</span>
          {COSIGN.slice(0, st + 1).map((c) => (
            <div key={c.s} className="cs2-ev hf-fade">
              <i />
              <span>
                <b>{c.e}</b>
                <small>
                  {c.who} · {c.t}
                </small>
              </span>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}

/* ---------- 6. clinical formats ---------- */

const SRC = {
  w: "Her move to Chicago, and the weekly calls home.",
  c: "PHQ-9 9 (mild, −2). GAD-7 7 (mild, −2).",
  n: "Calmer than last week. Sleep is still patchy.",
  x: "Check in on the wind-down routine.",
};
const FORMATS = {
  Prompts: [["What we worked on", SRC.w, ""], ["Check-in", SRC.c, ""], ["What I noticed", SRC.n, ""], ["Next time", SRC.x, ""]],
  SOAP: [["Subjective", SRC.w, "What we worked on"], ["Objective", SRC.c, "Check-in"], ["Assessment", SRC.n, "What I noticed"], ["Plan", SRC.x, "Next time"]],
  DAP: [["Data", `${SRC.w} ${SRC.c}`, "What we worked on + Check-in"], ["Assessment", SRC.n, "What I noticed"], ["Plan", SRC.x, "Next time"]],
};
type Fmt = keyof typeof FORMATS;

export function FormatView() {
  const [f, setF] = useState<Fmt>("SOAP");
  return (
    <div className="fv">
      <div className="fv-seg" role="tablist" aria-label="Note format">
        {(Object.keys(FORMATS) as Fmt[]).map((k) => (
          <button key={k} type="button" role="tab" aria-selected={f === k} className={f === k ? "on" : ""} onClick={() => setF(k)}>
            {k === "Prompts" ? "As written" : k}
          </button>
        ))}
      </div>
      <div className="fv-doc" key={f}>
        <header>
          <b>Emma S. · Session 6</b>
          <small>Tue 14 Mar 2023 · 50 min · Dr. A. Ellis</small>
        </header>
        {FORMATS[f].map(([h, v, from], i) => (
          <div key={h} className="fv-r" style={{ animationDelay: `${i * 60}ms` }}>
            <small>{h}</small>
            <p>{v}</p>
            {from && <i>from {from}</i>}
          </div>
        ))}
      </div>
    </div>
  );
}
