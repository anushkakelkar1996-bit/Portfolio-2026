// Static coded phone screens for the Therapize case: the tools practitioners
// used before, review flows, the shipped flow and edge-case states.
// Client names and note text are illustrative; no real client data.

import { IcCheck, IcChev, IcPlay, IcPlus } from "./Icons";
import { Card, Carry, Mini, Top, Who } from "./Reviews";

/* ---------- before: one practice, four apps ---------- */

export function OldCalendar() {
  return (
    <Mini>
      <Top l="March" r="Today" />
      <b className="mp-h">Tue 14</b>
      {[
        ["9:00", "Ethan – zoom"],
        ["11:30", "Olivia (resched?)"],
        ["17:00", "E.S. session 6"],
        ["19:00", "Jacob"],
      ].map(([t, n]) => (
        <div key={t} className="mx-cal">
          <small>{t}</small>
          <span>{n}</span>
        </div>
      ))}
      <div className="mx-cal ghost">
        <small>21:00</small>
        <span>Write up today&rsquo;s notes</span>
      </div>
    </Mini>
  );
}

export function OldChat() {
  return (
    <Mini>
      <Top l="‹ Chats" r="Olivia K." />
      <div className="mx-msg in">Hi, can we move tomorrow to 4?</div>
      <div className="mx-msg out">4 is taken, 5:30 works?</div>
      <div className="mx-msg in">Yes thank you!! Also what was the breathing thing you sent last time</div>
      <div className="mx-msg out">Let me find it, one sec</div>
      <div className="mx-msg in">🙏</div>
      <div className="mx-type">Message</div>
    </Mini>
  );
}

export function OldNotebook() {
  return (
    <Mini tone="paper">
      <Top l="‹ Notes" r="Done" />
      <b className="mp-h">E.S.</b>
      <small>14 Mar · last edited 21:40</small>
      <div className="mx-scrawl">
        <p>– move to Chicago, calls home Sundays</p>
        <p>– calmer?? sleep still bad</p>
        <p>– try wind down (did we say this last time?)</p>
        <p className="x">– check what we agreed in s4</p>
      </div>
    </Mini>
  );
}

export function OldMail() {
  return (
    <Mini>
      <Top l="‹ Inbox" r="Search" />
      <b className="mp-h">Search: breathing</b>
      {[
        ["Me → Emma", "Audio from today"],
        ["Me → Olivia", "Breathing exercise"],
        ["Me → Ethan", "Re: worksheet"],
        ["Me → Olivia", "Fwd: breathing"],
      ].map(([a, b]) => (
        <div key={a + b} className="mx-mail">
          <b>{a}</b>
          <small>{b}</small>
        </div>
      ))}
    </Mini>
  );
}

/* ---------- design review 1: each direction as a flow ---------- */

export function A1Index() {
  return (
    <Mini>
      <Top l="therapize" r="New" rOn />
      <b className="mp-h">Notebook</b>
      {["Emma S. · 7 Mar", "Untitled · 6 Mar", "Jacob T. · 6 Mar", "Untitled · 2 Mar", "Olivia K. · 1 Mar"].map((n) => (
        <div key={n} className="mx-li">
          <span>{n}</span>
          <i><IcChev /></i>
        </div>
      ))}
    </Mini>
  );
}

export function A3Saved() {
  return (
    <Mini>
      <Top l="therapize" r="New" rOn />
      <b className="mp-h">Notebook</b>
      <div className="mx-toast">Saved to Notebook</div>
      {["Untitled · 14 Mar", "Emma S. · 7 Mar", "Untitled · 6 Mar", "Jacob T. · 6 Mar"].map((n, i) => (
        <div key={n} className={`mx-li${i ? "" : " warn"}`}>
          <span>{n}</span>
          <i>{i ? <IcChev /> : "No client"}</i>
        </div>
      ))}
    </Mini>
  );
}

export function B2Interventions() {
  return (
    <Mini>
      <Top l="Back" r="Step 2 of 3" />
      <Who k="Interventions used" />
      {["CBT: thought records", "Psychoeducation", "Mindfulness", "Behavioural activation", "Other"].map((f, i) => (
        <div key={f} className="mx-check">
          <i className={i === 1 || i === 2 ? "on" : ""} />
          {f}
        </div>
      ))}
      <span className="mp-cta">Next: risk</span>
    </Mini>
  );
}

export function B3Risk() {
  return (
    <Mini>
      <Top l="Back" r="Step 3 of 3" />
      <Who k="Risk assessment" />
      {["Self-harm", "Harm to others", "Safeguarding"].map((f) => (
        <div key={f} className="mx-radio">
          <small>{f}</small>
          <span>
            <i className="sel">None</i>
            <i>Low</i>
            <i>Med</i>
            <i>High</i>
          </span>
        </div>
      ))}
      <div className="mp-warn">Required before you can sign. Nothing was flagged today.</div>
      <span className="mp-cta">Save note</span>
    </Mini>
  );
}

export function C1Ended() {
  return (
    <Mini tone="soft">
      <Top l="therapize" r="5:50 pm" />
      <div className="mx-banner">
        <small>Session ended · 5:50 pm</small>
        <b>Emma S. · Video · 50 min</b>
        <span>Write a quick note before your next client at 7:00.</span>
        <span className="mx-banner-act">
          <i>Write note</i>
          <em>About 2 min · Private to you</em>
        </span>
      </div>
      <b className="mp-h">Today</b>
      <div className="mp-row">
        <small>7:00</small>
        <b>Jacob T.</b>
        <i />
      </div>
    </Mini>
  );
}

export function C3Done() {
  return (
    <Mini tone="soft">
      <Top l="therapize" r="Today" />
      <div className="mx-done">
        <i><IcCheck s={20} /></i>
        <b>Note signed</b>
        <span>Signed 5:54 pm. Your plan will be waiting before Emma&rsquo;s next session.</span>
      </div>
      <Card k="Plan · for Tue 21 Mar" v="Check in on the wind-down routine." />
      <small className="mx-priv">Signed notes stay editable for 24 hours, then lock.</small>
    </Mini>
  );
}

/* ---------- design review 2: what the client would have seen ---------- */

export function R2ClientView() {
  return (
    <Mini>
      <Top l="‹ Sessions" r="Emma" />
      <Who k="Shared by Dr. Ellis" n="Session 6 notes" />
      <Card k="What we worked on" v="Your move, and the calls home." />
      <Card k="What I noticed" v="Calmer than last week. Sleep is still patchy." />
      <Card k="Next time" v="Check in on the wind-down." />
      <div className="mp-warn">Practitioners told us they would write less here.</div>
    </Mini>
  );
}

/* ---------- shipped flow ---------- */

export function F1Today() {
  return (
    <Mini tone="soft" tab="today">
      <Top l="therapize" r="Tue 14 Mar" />
      <b className="mp-h">Today</b>
      <small className="mx-sum">4 sessions · 1 note due</small>
      <div className="mp-row">
        <small>9:00</small>
        <b>Ethan M.</b>
        <i className="done">Done</i>
      </div>
      <div className="mp-row">
        <small>11:30</small>
        <b>Olivia K.</b>
        <i className="done">Done</i>
      </div>
      <div className="mp-row on">
        <small>5:00</small>
        <b>Emma S.</b>
        <i className="live">In session</i>
      </div>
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
    </Mini>
  );
}

export function F2Prompt() {
  return (
    <Mini tone="dim">
      <div className="mx-lock">
        <span className="mx-date">Tuesday, 14 March</span>
        <small>5:50</small>
        <div className="mx-notif">
          <b>therapize · now</b>
          <span>Session with Emma S. ended. Your note is ready, with the plan from last time.</span>
        </div>
      </div>
    </Mini>
  );
}

export function F3Note() {
  return (
    <Mini tone="soft">
      <Top l="‹ Today" r="Saved 5:52 pm" rOn />
      <Who k="Session 6 · Tue, 5:00 pm · Video" />
      <Carry k="Next time, from session 5" />
      <Card k="What we worked on" v="Her move to Chicago, and the calls home." />
      <Card k="What I noticed" v="Calmer than last week." />
      <Card k="Next time" v="What should we pick up?" empty />
      <small className="mx-priv">Only you can see this note.</small>
    </Mini>
  );
}

export function F4Keyboard() {
  return (
    <Mini tone="soft">
      <Top l="‹ Today" r="Saving…" />
      <Card k="What I noticed" v="Calmer than last week." />
      <div className="mp-card focus">
        <small>Next time</small>
        <span>
          Check in on the wind-down<i className="caret" />
        </span>
      </div>
      <div className="mx-kb">
        {["q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m"].map((r) => (
          <div key={r}>
            {r.split(" ").map((k) => (
              <i key={k}>{k}</i>
            ))}
          </div>
        ))}
        <div>
          <i className="w">space</i>
        </div>
      </div>
    </Mini>
  );
}

export function F5ClientLine() {
  return (
    <Mini tone="dim">
      <div className="mp-sheet">
        <span className="grab" />
        <b>Send Emma something</b>
        <small>Written separately from your note. Emma sees only this.</small>
        <div className="mp-card focus">
          <small>Message</small>
          <span>Here&rsquo;s the wind-down audio we tried today.</span>
        </div>
        <div className="mx-att"><IcPlay /> Wind-down audio · 10 min</div>
        <div className="mp-btns">
          <span>Cancel</span>
          <span className="pri">Send to Emma</span>
        </div>
      </div>
    </Mini>
  );
}

export function F6Finished() {
  return (
    <Mini tone="soft" tab="today">
      <Top l="therapize" r="Tue 14 Mar" />
      <div className="mx-toast ok">Note signed · Message sent to Emma</div>
      <b className="mp-h">Today</b>
      <small className="mx-sum">All notes done</small>
      <div className="mp-row">
        <small>5:00</small>
        <b>Emma S.</b>
        <i className="done">Done</i>
      </div>
      <div className="mp-row col on">
        <span>
          <small>7:00</small>
          <b>Jacob T.</b>
        </span>
        <div className="mp-carry">
          <small>Next time, from session 3</small>
          Talk about the new role.
        </div>
      </div>
    </Mini>
  );
}

export function ClientApp() {
  return (
    <Mini>
      <Top l="‹ Messages" r="Emma’s app" />
      <Who k="From your therapist" n="Dr. Ellis" />
      <div className="mx-msg in">Here&rsquo;s the wind-down audio we tried today.</div>
      <div className="mx-att"><IcPlay /> Wind-down audio · 10 min</div>
      <div className="mx-next">
        <small>Next session · Video</small>
        <b>Tue 21 Mar · 5:00 pm · 50 min</b>
      </div>
      <small className="mx-priv">Session notes are private to your therapist.</small>
    </Mini>
  );
}

/* ---------- edge cases ---------- */

export function EFirst() {
  return (
    <Mini tone="soft">
      <Top l="‹ Today" r="Saved" rOn />
      <Who k="Session 1 · first session" n="Jacob T." />
      <div className="mp-carry neutral">
        <small>From Jacob&rsquo;s intake</small>
        Work stress since a promotion. Wants tools for sleep.
      </div>
      <Card k="What we worked on" v="What brought you here?" empty />
      <Card k="What I noticed" v="Anything to remember?" empty />
      <Card k="Next time" v="What should we pick up?" empty />
    </Mini>
  );
}

export function EOverdue() {
  return (
    <Mini tone="soft" tab="today">
      <Top l="therapize" r="Wed 15 Mar" />
      <div className="mx-due">
        <b>2 notes from yesterday</b>
        <span>Emma S. · Jacob T.</span>
        <i>Finish now</i>
      </div>
      <b className="mp-h">Today</b>
      <div className="mp-row">
        <small>10:00</small>
        <b>Ethan M.</b>
        <i />
      </div>
      <div className="mp-row">
        <small>2:00</small>
        <b>Olivia K.</b>
        <i />
      </div>
    </Mini>
  );
}

export function ENoShow() {
  return (
    <Mini tone="soft">
      <Top l="‹ Today" r="" />
      <Who k="Session 4 · Tue, 11:30 am" n="Olivia K." />
      <b className="mx-q">What happened?</b>
      {["Session took place", "Client didn’t attend", "Cancelled late"].map((o, i) => (
        <div key={o} className={`mx-opt${i === 1 ? " on" : ""}`}>
          {o}
        </div>
      ))}
      <Card k="Short note (optional)" v="Messaged at 11:40, no reply." />
      <span className="mp-cta">Save · keeps last plan</span>
    </Mini>
  );
}

export function ELocked() {
  return (
    <Mini>
      <Top l="‹ Emma S." r="Finished" />
      <Who k="Session 5 · 7 Mar · finished 7 Mar, 6:02 pm" />
      <Card k="What we worked on" v="The calls home." />
      <Card k="Next time" v="Try a 10-minute wind-down." />
      <div className="mx-add">
        <small>Added 9 Mar</small>
        Emma messaged: the audio helped on two nights.
      </div>
      <span className="mx-ghost"><IcPlus s={14} /> Add a dated note</span>
      <small className="mx-priv">Signed by Dr. Ellis, 7 Mar at 6:02 pm · Locked</small>
    </Mini>
  );
}

export function EOffline() {
  return (
    <Mini tone="soft">
      <Top l="‹ Today" r="On this phone" />
      <div className="mx-off">No connection. Draft saved on this phone at 5:53 pm. It will sync when you reconnect.</div>
      <Who k="Session 6 · Tue, 5:00 pm" />
      <Card k="What we worked on" v="Her move, and the calls home." />
      <Card k="What I noticed" v="Calmer than last week." />
      <span className="mp-cta">Finish when online</span>
    </Mini>
  );
}

export function EEmpty() {
  return (
    <Mini tone="soft" tab="today">
      <Top l="therapize" r="Sun 19 Mar" />
      <b className="mp-h">Today</b>
      <div className="mx-empty">
        <b>No sessions today</b>
        <span>All notes from this week are done.</span>
      </div>
      <small>Up next</small>
      <div className="mp-row">
        <small>Mon</small>
        <b>Ethan M. · 9:00</b>
        <i />
      </div>
    </Mini>
  );
}
