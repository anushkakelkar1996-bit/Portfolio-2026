// Coded Therapize practitioner screens for the case study. Client names and
// note text are illustrative; no real client data.

const DAY = [
  { t: "9:00 am", who: "Ethan M.", s: "Note done", st: "done" },
  { t: "11:30 am", who: "Olivia K.", s: "Note done", st: "done" },
  { t: "5:00 pm", who: "Emma S.", s: "Writing note", st: "now" },
  { t: "7:00 pm", who: "Jacob T.", s: "Next time: the new role", st: "next" },
] as const;

const PAST = [
  { n: "Session 5", d: "Tue 7 Mar", next: "Try a 10-minute wind-down before bed." },
  { n: "Session 4", d: "Tue 28 Feb", next: "Talk about the calls home." },
  { n: "Session 3", d: "Tue 21 Feb", next: "Notice when the worry starts." },
];

export const NOTE = [
  { k: "What we worked on", v: "Her move to Chicago, and the weekly calls home." },
  { k: "What I noticed", v: "Calmer than last week. Sleep is still patchy." },
  { k: "Next time", v: "Check in on the wind-down routine." },
];

/** The practitioner's desk: today on the left, the note in the middle, the client's history on the right. */
export function NoteDesk() {
  return (
    <div className="tzd" role="img" aria-label="Therapize for practitioners: today's sessions, a session note with three prompts, and the client's past sessions">
      <div className="tzd-bar">
        <span className="tzd-logo">
          <span className="tz-mark" />
          therapize
        </span>
        <span className="tzd-date">Tuesday, 14 March</span>
      </div>
      <div className="tzd-body">
        <aside className="tzd-day">
          <span className="tzd-k">Today</span>
          {DAY.map((d) => (
            <div key={d.who} className={`tzd-ses ${d.st}`}>
              <span className="tzd-t">{d.t}</span>
              <b>{d.who}</b>
              <small>{d.s}</small>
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
          <div className="tzd-carry">
            <small>Next time, from session 5</small>
            Try a 10-minute wind-down before bed.
          </div>
          {NOTE.map((p) => (
            <div key={p.k} className="tzd-f">
              <small>{p.k}</small>
              <p>{p.v}</p>
            </div>
          ))}
          <div className="tzd-share">
            <span className="tzd-sw on">
              <span />
            </span>
            <span>
              <b>Share with Emma</b>
              <small>The wind-down audio we tried today</small>
            </span>
          </div>
          <footer>
            <small>Saved just now</small>
            <span className="tzd-btn">Finish note</span>
          </footer>
        </article>

        <aside className="tzd-ctx">
          <span className="tzd-k">Emma&rsquo;s sessions</span>
          {PAST.map((p) => (
            <div key={p.n} className="tzd-past">
              <span>
                <b>{p.n}</b>
                <small>{p.d}</small>
              </span>
              <p>{p.next}</p>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}

/** The phone, right after a session ends. */
export function PhoneNote() {
  return (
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
        <div className="tz-pane in">
          <span className="tz-k">Session ended · Emma S.</span>
          <div className="tz-carry">
            <small>Next time, from session 5</small>
            Try a 10-minute wind-down before bed.
          </div>
          {NOTE.map((p) => (
            <div key={p.k} className="tz-f">
              <small>{p.k}</small>
              <span className="tz-line">{p.v}</span>
            </div>
          ))}
          <span className="tz-k soft2">Only you can see this note.</span>
          <span className="tz-cta">Finish note</span>
        </div>
      </div>
    </div>
  );
}
