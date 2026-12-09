// Therapize web workspace: the app shell and the primary web screens.
// Names, scores and text are illustrative; no real client data.

import {
  IcBell, IcCal, IcChart, IcCheck, IcChev, IcClients, IcClip, IcGear, IcInbox, IcLock, IcNote, IcPlay, IcPlus,
  IcSearch, IcSend, IcToday, IcVideo,
} from "./Icons";

export type Nav = "Today" | "Schedule" | "Clients" | "Notes" | "Messages" | "Outcomes";

const NAV: [Nav, React.ReactNode, string?][] = [
  ["Today", <IcToday key="t" s={17} />],
  ["Schedule", <IcCal key="s" s={17} />],
  ["Clients", <IcClients key="c" s={17} />],
  ["Notes", <IcNote key="n" s={17} />, "1"],
  ["Messages", <IcInbox key="m" s={17} />, "2"],
  ["Outcomes", <IcChart key="o" s={17} />],
];

export function AppShell({
  nav,
  crumbs,
  label,
  actions,
  children,
  className,
}: {
  nav: Nav;
  crumbs: string[];
  label: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`ws ${className ?? ""}`} role="img" aria-label={label}>
      <aside className="ws-side">
        <div className="ws-brand">
          <span className="tz-wm">therapize.</span>
        </div>
        <nav className="ws-nav">
          {NAV.map(([n, ic, badge]) => (
            <span key={n} className={n === nav ? "on" : ""}>
              {ic}
              {n}
              {badge && <i>{badge}</i>}
            </span>
          ))}
          <hr />
          <span>
            <IcGear s={17} />
            Settings
          </span>
        </nav>
        <div className="ws-me">
          <span className="av">AE</span>
          <span>
            <b>Dr. A. Ellis</b>
            <small>Ellis Counseling</small>
          </span>
        </div>
      </aside>
      <div className="ws-main">
        <header className="ws-top">
          <div className="ws-crumbs">
            {crumbs.map((c, i) => (
              <span key={c} className={i === crumbs.length - 1 ? "on" : ""}>
                {i > 0 && <IcChev s={12} />}
                {c}
              </span>
            ))}
          </div>
          <div className="ws-search">
            <IcSearch s={14} />
            Search clients and notes
            <kbd>⌘K</kbd>
          </div>
          <span className="ws-bell">
            <IcBell s={17} />
            <i />
          </span>
          {actions}
        </header>
        <div className="ws-body">{children}</div>
      </div>
    </div>
  );
}

export function Av({ i, c = "g" }: { i: string; c?: "g" | "b" | "c" | "p" | "n" }) {
  return <span className={`av ${c}`}>{i}</span>;
}

/* ---------- 1. Today dashboard ---------- */

const SCHEDULE = [
  { t: "9:00", e: "9:50", n: "Ethan M.", i: "EM", c: "b" as const, k: "Individual · Video", st: "done", s: "Note signed" },
  { t: "11:30", e: "12:20", n: "Olivia K.", i: "OK", c: "p" as const, k: "Individual · In person", st: "done", s: "Note signed" },
  { t: "5:00", e: "5:50", n: "Emma S.", i: "ES", c: "g" as const, k: "Individual · Video", st: "due", s: "Note due" },
  { t: "7:00", e: "7:50", n: "Jacob T.", i: "JT", c: "c" as const, k: "Individual · Video", st: "up", s: "In 1 hr 08 min" },
];

export function TodayWeb() {
  return (
    <AppShell
      nav="Today"
      crumbs={["Today"]}
      label="Therapize web workspace, Today: four sessions with documentation status, the next client's carried-forward plan and check-in scores"
      actions={
        <span className="wb-btn pri">
          <IcPlus s={14} />
          New session
        </span>
      }
    >
      <div className="wt">
        <div className="wt-h">
          <div>
            <h4>Tuesday, 14 March</h4>
            <small>4 sessions · 1 note due · next session at 7:00 pm</small>
          </div>
          <div className="wb-seg">
            <span className="on">Day</span>
            <span>Week</span>
          </div>
        </div>
        <div className="wt-stats">
          {[
            ["Sessions today", "4", "3 completed"],
            ["Notes due", "1", "Emma S. · 5:00 pm"],
            ["Check-ins received", "3", "of 4 clients"],
            ["Unread messages", "2", "Olivia K., Jacob T."],
          ].map(([k, v, d]) => (
            <div key={k}>
              <small>{k}</small>
              <b>{v}</b>
              <span>{d}</span>
            </div>
          ))}
        </div>
        <div className="wt-grid">
          <section className="wb-card">
            <header>
              <b>Schedule</b>
              <span className="wb-link">View week</span>
            </header>
            <div className="wt-tbl">
              <div className="wt-r head">
                <span>Time</span>
                <span>Client</span>
                <span>Session</span>
                <span>Documentation</span>
                <span />
              </div>
              {SCHEDULE.map((r) => (
                <div key={r.n} className={`wt-r ${r.st === "due" ? "hl" : ""}`}>
                  <span className="tm">
                    {r.t}
                    <small>{r.e}</small>
                  </span>
                  <span className="wpp">
                    <Av i={r.i} c={r.c} />
                    {r.n}
                  </span>
                  <span className="mut">{r.k}</span>
                  <span>
                    <i className={`st ${r.st}`}>{r.s}</i>
                  </span>
                  <span className="act">
                    {r.st === "due" ? (
                      <span className="wb-btn pri sm">Write note</span>
                    ) : r.st === "up" ? (
                      <span className="wb-btn sm">
                        <IcVideo s={13} />
                        Join
                      </span>
                    ) : (
                      <span className="wb-btn ghost sm">Open</span>
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div className="wt-fu">
              <b>Follow-ups</b>
              {[
                ["Treatment plan review", "Emma S.", "Due in 12 days", ""],
                ["Intake forms", "Grace J. · new client", "2 of 3 complete", ""],
                ["Reschedule request", "Olivia K.", "Thu 5:00 → 5:30 pm", "c"],
              ].map(([t, w, d, c]) => (
                <div key={t}>
                  <span className={`wt-ck ${c}`} />
                  <span>
                    {t}
                    <small>{w}</small>
                  </span>
                  <small>{d}</small>
                </div>
              ))}
            </div>
          </section>
          <section className="wb-card wt-next">
            <header>
              <b>Up next</b>
              <small>7:00 pm · in 1 hr</small>
            </header>
            <div className="wpp lg">
              <Av i="JT" c="c" />
              <span>
                <b>Jacob T.</b>
                <small>Session 4 · client since Feb 2023</small>
              </span>
            </div>
            <div className="wb-plan">
              <small>Next time, from session 3</small>
              Talk about the new role and the first week back.
            </div>
            <div className="wt-scores">
              <span>
                <small>PHQ-9</small>
                <b>11</b>
                <i className="dn">−3</i>
              </span>
              <span>
                <small>GAD-7</small>
                <b>9</b>
                <i className="dn">−1</i>
              </span>
            </div>
            <div className="wt-goals">
              <small>Active goals</small>
              <span>Work stress</span>
              <span>Sleep</span>
            </div>
            <span className="wb-btn full">Open client record</span>
          </section>
        </div>
      </div>
    </AppShell>
  );
}

/* ---------- 2. Session note editor ---------- */

export function NoteWeb() {
  return (
    <AppShell
      nav="Today"
      crumbs={["Today", "Emma S.", "Session 6"]}
      label="Therapize web workspace, session note: carried-forward plan, three prompts, a separate message to the client and a client summary panel"
      actions={
        <>
          <span className="wb-save">
            <IcCheck s={13} />
            Saved
          </span>
          <span className="wb-btn pri">Sign note</span>
        </>
      }
    >
      <div className="wn">
        <article className="wn-doc">
          <header>
            <div className="wpp lg">
              <Av i="ES" c="g" />
              <span>
                <b>Emma S.</b>
                <small>Session 6 · Tue 14 Mar, 5:00 – 5:50 pm · Video</small>
              </span>
            </div>
            <span className="wb-tag">
              <IcLock s={12} />
              Private to you
            </span>
          </header>
          <div className="wb-plan">
            <small>Next time, from session 5 · 7 Mar</small>
            Try a 10-minute wind-down before bed.
          </div>
          {[
            ["What we worked on", "Her move to Chicago and the weekly calls home. Sundays remain the hardest day; she has started planning a short walk after each call."],
            ["What I noticed", "Calmer than last week, more settled in her new role. Sleep is still patchy on Sundays. PHQ-9 down 2 points."],
            ["Next time", "Check in on the wind-down routine and how the Sunday walk went."],
          ].map(([k, v], i) => (
            <div key={k} className={`wn-f${i === 2 ? " focus" : ""}`}>
              <label>{k}</label>
              <p>
                {v}
                {i === 2 && <i className="caret" />}
              </p>
            </div>
          ))}
          <div className="wn-goals">
            <small>Goals addressed</small>
            <span className="on">
              <IcCheck s={12} />
              Sleep
            </span>
            <span className="on">
              <IcCheck s={12} />
              Family
            </span>
            <span>
              <IcPlus s={12} />
              Work
            </span>
          </div>
          <div className="wn-send">
            <div>
              <b>Message to Emma</b>
              <small>Sent separately. Emma never sees this note.</small>
            </div>
            <div className="wn-msg">
              Here&rsquo;s the wind-down audio we tried today. Try it on Sunday evening.
              <span className="wb-file">
                <IcPlay s={11} />
                Wind-down audio · 10 min
              </span>
            </div>
          </div>
        </article>
        <aside className="wn-side">
          <section>
            <small>Check-ins · before session 6</small>
            <div className="wt-scores">
              <span>
                <small>PHQ-9</small>
                <b>9</b>
                <i className="dn">−2</i>
              </span>
              <span>
                <small>GAD-7</small>
                <b>7</b>
                <i className="dn">−2</i>
              </span>
            </div>
            <svg viewBox="0 0 160 40" className="wn-spark" aria-hidden="true">
              <polyline points="4,6 34,10 64,16 94,13 124,24 156,30" />
            </svg>
          </section>
          <section>
            <small>Previous sessions</small>
            {[
              ["Session 5", "7 Mar", "Try a 10-minute wind-down before bed."],
              ["Session 4", "28 Feb", "Talk about the calls home."],
              ["Session 3", "21 Feb", "Notice when the worry starts."],
            ].map(([n, d, p]) => (
              <div key={n} className="wn-past">
                <span>
                  <b>{n}</b>
                  <small>{d}</small>
                </span>
                {p}
              </div>
            ))}
          </section>
          <section>
            <small>Treatment plan</small>
            <div className="wn-plan">
              <span>Review due in 12 days</span>
              <span className="wn-bar">
                <i style={{ width: "86%" }} />
              </span>
            </div>
          </section>
        </aside>
      </div>
    </AppShell>
  );
}

/* ---------- 3. Client messaging ---------- */

const THREADS = [
  { n: "Emma S.", i: "ES", c: "g" as const, p: "Thank you, I’ll try it Sunday.", t: "5:58 pm", on: true },
  { n: "Olivia K.", i: "OK", c: "p" as const, p: "Can we move Thursday to 5:30?", t: "2:14 pm", u: true },
  { n: "Jacob T.", i: "JT", c: "c" as const, p: "Running 5 min late tonight", t: "1:02 pm", u: true },
  { n: "Ethan M.", i: "EM", c: "b" as const, p: "Worksheet attached", t: "Mon" },
];

export function MessagesWeb() {
  return (
    <AppShell
      nav="Messages"
      crumbs={["Messages", "Emma S."]}
      label="Therapize web workspace, messages: conversation list and a thread with a client, with resources sent separately from clinical notes"
    >
      <div className="wm">
        <aside className="wm-list">
          <div className="wb-seg sm">
            <span className="on">All</span>
            <span>Unread · 2</span>
          </div>
          {THREADS.map((t) => (
            <div key={t.n} className={`wm-th${t.on ? " on" : ""}`}>
              <Av i={t.i} c={t.c} />
              <span>
                <b>{t.n}</b>
                <small>{t.p}</small>
              </span>
              <em>
                {t.t}
                {t.u && <i />}
              </em>
            </div>
          ))}
        </aside>
        <div className="wm-thread">
          <div className="wm-hd">
            <div className="wpp">
              <Av i="ES" c="g" />
              <span>
                <b>Emma S.</b>
                <small>Next session · Tue 21 Mar, 5:00 pm</small>
              </span>
            </div>
            <span className="wb-tag">
              <IcLock s={12} />
              Session notes are never shared
            </span>
          </div>
          <div className="wm-msgs">
            <small className="wm-day">Tuesday 14 March</small>
            <div className="wm-b out">
              Here&rsquo;s the wind-down audio we tried today. Try it on Sunday evening.
              <span className="wb-file">
                <IcPlay s={11} />
                Wind-down audio · 10 min
              </span>
              <small>5:52 pm · Delivered</small>
            </div>
            <div className="wm-b in">
              Thank you, I&rsquo;ll try it Sunday.
              <small>5:58 pm</small>
            </div>
          </div>
          <div className="wm-comp">
            <span className="mut">Write a message to Emma…</span>
            <span className="wm-tools">
              <IcClip s={16} />
              <span className="wb-btn pri sm">
                <IcSend s={13} />
                Send
              </span>
            </span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
