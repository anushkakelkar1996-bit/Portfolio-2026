// Larger coded boards for the Therapize case: desktop screens, the research
// wall, explorations and the component sheet. Names and text are illustrative.

/* ---------- desktop chrome ---------- */

function Desk({ label, nav, children }: { label: string; nav: string; children: React.ReactNode }) {
  return (
    <div className="tzd dx" role="img" aria-label={label}>
      <div className="tzd-bar">
        <span className="tzd-logo">
          <span className="tz-mark" />
          therapize
        </span>
        <span className="dx-nav">
          {["Today", "Clients", "Week"].map((n) => (
            <i key={n} className={n === nav ? "on" : ""}>
              {n}
            </i>
          ))}
        </span>
        <span className="tzd-date">Dr. A. Ellis</span>
      </div>
      {children}
    </div>
  );
}

const TIMELINE = [
  { n: "Session 6", d: "Tue 14 Mar", w: "Her move to Chicago, and the calls home.", next: "Check in on the wind-down routine.", sent: "Wind-down audio", st: "Writing" },
  { n: "Session 5", d: "Tue 7 Mar", w: "The calls home on Sundays.", next: "Try a 10-minute wind-down before bed.", add: "9 Mar · the audio helped on two nights", st: "Done" },
  { n: "Session 4", d: "Tue 28 Feb", w: "Settling in at the new job.", next: "Talk about the calls home.", st: "Done" },
  { n: "Session 3", d: "Tue 21 Feb", w: "Worry at night, mostly about family.", next: "Notice when the worry starts.", sent: "Worry log", st: "Done" },
];

/** A client's history as a chain of sessions, each plan leading into the next. */
export function ClientTimeline() {
  return (
    <Desk label="A client's history on Therapize: every session with its note, the plan carried forward, and what was sent to the client" nav="Clients">
      <div className="dx-tl">
        <aside className="dx-prof">
          <span className="dx-av">ES</span>
          <b>Emma S.</b>
          <small>Client since Jan 2023 · Weekly, Tue 5:00 pm</small>
          <div className="dx-kv">
            <small>Focus</small>
            Relocation, sleep, family
          </div>
          <div className="dx-kv">
            <small>Sessions</small>6 · next Tue 21 Mar
          </div>
          <div className="dx-kv">
            <small>Sent to Emma</small>2 resources, 3 messages
          </div>
        </aside>
        <div className="dx-chain">
          <div className="dx-chain-h">
            <b>Sessions</b>
            <span>Search Emma&rsquo;s notes</span>
          </div>
          {TIMELINE.map((s) => (
            <div key={s.n} className="dx-s">
              <span className={`dx-dot ${s.st === "Writing" ? "now" : ""}`} />
              <div className="dx-sc">
                <header>
                  <b>{s.n}</b>
                  <small>{s.d}</small>
                  <i className={s.st === "Writing" ? "w" : "d"}>{s.st}</i>
                </header>
                <p>{s.w}</p>
                <div className="dx-next">
                  <small>Next time</small>
                  {s.next}
                </div>
                {(s.sent || s.add) && (
                  <div className="dx-meta">
                    {s.sent && <span>Sent to Emma · {s.sent}</span>}
                    {s.add && <span>Added {s.add}</span>}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Desk>
  );
}

const DAYS = ["Mon 13", "Tue 14", "Wed 15", "Thu 16", "Fri 17"];
const WEEK: Record<string, [string, string, "d" | "w" | "due" | "up"][]> = {
  "Mon 13": [["10:00", "Ethan M.", "d"], ["2:00", "Sara P.", "d"], ["6:00", "Noah R.", "due"]],
  "Tue 14": [["9:00", "Ethan M.", "d"], ["11:30", "Olivia K.", "d"], ["5:00", "Emma S.", "w"], ["7:00", "Jacob T.", "up"]],
  "Wed 15": [["10:00", "Liam B.", "up"], ["4:00", "Grace J.", "up"]],
  "Thu 16": [["9:00", "Sara P.", "up"], ["12:00", "Olivia K.", "up"], ["6:00", "Chloe V.", "up"]],
  "Fri 17": [["11:00", "Noah R.", "up"]],
};
const ST = { d: "Note done", w: "Writing", due: "Note due", up: "" };

/** The week, with each session's note state, so nothing slips to Sunday. */
export function WeekView() {
  return (
    <Desk label="A practitioner's week on Therapize: sessions per day with each note's state, and notes still due" nav="Week">
      <div className="dx-wk">
        <div className="dx-wk-h">
          <b>13 – 17 March</b>
          <span className="dx-pill due">1 note due</span>
          <span className="dx-pill">13 sessions</span>
        </div>
        <div className="dx-grid">
          {DAYS.map((d) => (
            <div key={d} className={`dx-col${d === "Tue 14" ? " today" : ""}`}>
              <small>{d}</small>
              {WEEK[d].map(([t, n, s]) => (
                <div key={t + n} className={`dx-ev ${s}`}>
                  <small>{t}</small>
                  <b>{n}</b>
                  {ST[s] && <i>{ST[s]}</i>}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Desk>
  );
}

/* ---------- research wall ---------- */

const WALL = [
  {
    t: "Notes happen in minutes",
    c: "g",
    s: ["Writes notes in the car park between clients", "Ten minutes between sessions, sometimes five", "Anything not written by 7 pm waits until Sunday", "Uses voice memos when typing feels slow"],
  },
  {
    t: "Forms feel like paperwork",
    c: "y",
    s: ["Skips required fields that don’t apply to counselling", "Template copied from a previous clinic, half unused", "Wants structure, not a checklist", "Rewrites the same sentence every week"],
  },
  {
    t: "Prep means rereading",
    c: "b",
    s: ["Rereads the last two notes before every session", "Can’t remember what was agreed last time", "Scrolls chat to find what was sent", "Keeps a sticky note of plans on the desk"],
  },
  {
    t: "Privacy shapes the note",
    c: "p",
    s: ["Writes less if a client might read it", "Keeps a second, private notebook", "Wants to send homework without sending the note", "Worried about notes on a shared laptop"],
  },
];

/** Synthesis wall from interviews and after-session walkthroughs, grouped into four themes. */
export function ResearchWall() {
  return (
    <div className="rw" role="img" aria-label="Research synthesis: observations from practitioner interviews grouped into four themes">
      {WALL.map((g) => (
        <div key={g.t} className="rw-g">
          <b>{g.t}</b>
          <div className="rw-s">
            {g.s.map((s, i) => (
              <span key={s} className={`rw-n ${g.c}`} style={{ rotate: `${[-1.5, 1, -0.5, 1.5][i]}deg` }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- a practitioner's day, before and after ---------- */

const SLOTS = [
  { at: 0, len: 9, n: "Ethan" },
  { at: 23, len: 9, n: "Olivia" },
  { at: 53, len: 9, n: "Emma" },
  { at: 70, len: 9, n: "Jacob" },
];

/** Two rows: notes pile up after the last client, or get written in each gap. */
export function DayBars() {
  return (
    <div className="db" role="img" aria-label="A practitioner's day: before, four notes pile up at 9 pm; after, each note is written in the gap after its session">
      <div className="db-axis">
        {["9 am", "11", "1 pm", "3", "5", "7", "9 pm"].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      {(["before", "after"] as const).map((row) => (
        <div key={row} className={`db-row ${row}`}>
          <small>{row === "before" ? "Before" : "On Therapize"}</small>
          <div className="db-track">
            {SLOTS.map((s, i) => (
              <span key={s.n} className="db-s" style={{ left: `${s.at}%`, width: `${s.len}%` }}>
                {s.n}
                {row === "after" && (
                  <i className="db-n" style={{ animationDelay: `${0.6 + i * 0.9}s` }}>
                    Note
                  </i>
                )}
              </span>
            ))}
            {row === "before" && (
              <span className="db-pile" style={{ left: "88%" }}>
                <i>4 notes</i>
              </span>
            )}
            <span className="db-sweep" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- landscape ---------- */

export const PATTERNS = [
  {
    t: "Clinical templates",
    d: "Built for insurance records. Thorough, but every field is mandatory and most don’t apply to counselling.",
    take: "Plan as its own field",
    leave: "Required fields and multi-step forms",
    k: "form",
  },
  {
    t: "Blank documents",
    d: "Fast to open and flexible, but every note ends up with a different shape and nothing links to the session.",
    take: "Writing in your own words",
    leave: "Notes with no session attached",
    k: "doc",
  },
  {
    t: "Journaling apps",
    d: "Warm, guided prompts that make writing feel light. Built for one person, not for a caseload.",
    take: "Short prompts, one at a time",
    leave: "No sense of the client or the week",
    k: "journal",
  },
];

export function PatternArt({ k }: { k: string }) {
  if (k === "form")
    return (
      <div className="pa form" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i}>
            <i />
            <b />
          </span>
        ))}
      </div>
    );
  if (k === "doc")
    return (
      <div className="pa doc" aria-hidden="true">
        {[90, 100, 70, 95, 40].map((w, i) => (
          <i key={i} style={{ width: `${w}%` }} />
        ))}
      </div>
    );
  return (
    <div className="pa journal" aria-hidden="true">
      <span>How did today feel?</span>
      <b />
      <span>One thing you noticed</span>
      <b />
    </div>
  );
}

/* ---------- explorations: the carried plan ---------- */

export const CARRY = [
  { t: "Quote the last note", v: "dropped", why: "Too long to scan. Practitioners reread the quote instead of writing." },
  { t: "Plan only", v: "chosen", why: "One line, written by them last week. Enough to start the session." },
  { t: "Plan as a checklist", v: "dropped", why: "Turned therapy goals into tasks, which felt wrong for counselling." },
  { t: "Last three plans", v: "dropped", why: "Useful for reviews, noisy every week. Moved to the client history." },
  { t: "Banner on Today only", v: "kept", why: "Kept as a second place, so prep happens before the client joins." },
  { t: "Inside the first prompt", v: "dropped", why: "Mixed last week’s words with this week’s. Hard to tell apart." },
];

export function CarryArt({ i }: { i: number }) {
  const plan = "Try a 10-minute wind-down before bed.";
  switch (i) {
    case 0:
      return (
        <div className="ca" aria-hidden="true">
          <div className="ca-q">
            <small>From session 5</small>
            The calls home on Sundays are hard. Calmer when she has a routine. Sleep still patchy, so we agreed to try a
            10-minute wind-down before bed and see…
          </div>
        </div>
      );
    case 1:
      return (
        <div className="ca" aria-hidden="true">
          <div className="mp-carry">
            <small>Next time, from session 5</small>
            {plan}
          </div>
        </div>
      );
    case 2:
      return (
        <div className="ca" aria-hidden="true">
          <div className="ca-list">
            <span><i className="on" />Wind-down routine</span>
            <span><i />Sunday calls</span>
            <span><i />Sleep diary</span>
          </div>
        </div>
      );
    case 3:
      return (
        <div className="ca" aria-hidden="true">
          {["S5 · Try a wind-down", "S4 · The calls home", "S3 · Notice the worry"].map((p) => (
            <div key={p} className="ca-row">
              {p}
            </div>
          ))}
        </div>
      );
    case 4:
      return (
        <div className="ca" aria-hidden="true">
          <div className="mp-row col">
            <span>
              <small>5:00</small>
              <b>Emma S.</b>
            </span>
            <div className="mp-carry">
              <small>Next time</small>
              {plan}
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="ca" aria-hidden="true">
          <div className="mp-card">
            <small>What we worked on</small>
            <span>
              <span className="ph">{plan} </span>
              Her move to Chicago…
            </span>
          </div>
        </div>
      );
  }
}

/* ---------- explorations: what the client receives ---------- */

export const SHARE = [
  { t: "Share the whole note", v: "dropped", why: "Tested in review 2. Practitioners edited what they observed." },
  { t: "Choose prompts to share", v: "dropped", why: "Every note became a decision about privacy, every week." },
  { t: "A separate line for the client", v: "chosen", why: "Written for the client on purpose. The note never leaves." },
  { t: "Send later from history", v: "kept", why: "Kept for resources found after the session ends." },
];

export function ShareArt({ i }: { i: number }) {
  switch (i) {
    case 0:
      return (
        <div className="ca" aria-hidden="true">
          <div className="mp-toggle">
            Share this note with Emma
            <i className="sw on" />
          </div>
        </div>
      );
    case 1:
      return (
        <div className="ca" aria-hidden="true">
          {["What we worked on", "What I noticed", "Next time"].map((p, j) => (
            <div key={p} className="ca-row eye">
              {p}
              <i className={j === 1 ? "" : "on"}>{j === 1 ? "Private" : "Shared"}</i>
            </div>
          ))}
        </div>
      );
    case 2:
      return (
        <div className="ca" aria-hidden="true">
          <div className="mp-card">
            <small>Next time</small>
            <span>Check in on the wind-down.</span>
          </div>
          <div className="ca-send">
            <small>For Emma</small>
            Here&rsquo;s the audio we tried today.
          </div>
        </div>
      );
    default:
      return (
        <div className="ca" aria-hidden="true">
          <div className="ca-row">
            Session 5 · 7 Mar <i className="lnk">Send Emma something</i>
          </div>
          <div className="ca-row">
            Session 4 · 28 Feb <i className="lnk">Send</i>
          </div>
        </div>
      );
  }
}

/* ---------- component sheet ---------- */

export function StateSheet() {
  return (
    <div className="ss">
      <div className="ss-b">
        <small>Note states</small>
        <div className="ss-chips">
          <span className="due">Note due</span>
          <span className="w">Writing</span>
          <span className="d">Done</span>
          <span className="l">Finished · locked</span>
          <span className="o">Saved on phone</span>
        </div>
      </div>
      <div className="ss-b">
        <small>Colour</small>
        <div className="ss-sw">
          {[
            ["#2e6b4f", "Moss", "Actions, done"],
            ["#e2f0e8", "Mint", "Carried plan"],
            ["#141311", "Ink", "Text, primary button"],
            ["#fbefe6", "Clay", "Due, warnings"],
            ["#f8fbf9", "Mist", "Note background"],
          ].map(([c, n, u]) => (
            <span key={n}>
              <i style={{ background: c }} />
              <b>{n}</b>
              <small>{u}</small>
            </span>
          ))}
        </div>
      </div>
      <div className="ss-b">
        <small>Type</small>
        <div className="ss-ty">
          <span className="a">Emma S.<small>Client name · 17 / 500</small></span>
          <span className="b">What I noticed<small>Prompt label · 11.5 / 400</small></span>
          <span className="c">Calmer than last week.<small>Note text · 14 / 400</small></span>
        </div>
      </div>
      <div className="ss-b anat">
        <small>Prompt card</small>
        <div className="ss-card">
          <span className="ss-pin p1">1</span>
          <span className="ss-pin p2">2</span>
          <span className="ss-pin p3">3</span>
          <div className="mp-card">
            <small>Next time</small>
            <span>Check in on the wind-down routine.</span>
          </div>
        </div>
        <ol className="ss-ol">
          <li>A label written as a question you&rsquo;d ask yourself, not a field name</li>
          <li>Free text, no character limit, no required fields</li>
          <li>Empty cards collapse when the note is finished</li>
        </ol>
      </div>
    </div>
  );
}
