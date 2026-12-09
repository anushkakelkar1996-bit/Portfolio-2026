// Small coded phone screens for the design reviews on the Therapize case.
// They mirror the design canvas ("Therapize session notes: design reviews").
// Client names and note text are illustrative.

import { IcBack, StatusBar, TabBar, type Tab } from "./Icons";

export function Mini({
  children,
  tone = "plain",
  tab,
  t,
}: {
  children: React.ReactNode;
  tone?: "plain" | "soft" | "dim" | "paper";
  tab?: Tab;
  t?: string;
}) {
  return (
    <div className={`mp ${tone}${tab ? " has-tb" : ""}`} aria-hidden="true">
      <div className="mp-sc">
        <StatusBar t={t} dark={tone === "dim"} />
        {children}
        {tab && <TabBar on={tab} />}
        <i className="mp-home" />
      </div>
    </div>
  );
}

export function Top({ l, r, rOn }: { l: string; r?: string; rOn?: boolean }) {
  const back = l.startsWith("‹");
  return (
    <div className="mp-top">
      {l === "therapize" ? (
        <span className="tz-wm">therapize.</span>
      ) : back ? (
        <span className="mp-back">
          <IcBack s={18} />
          {l.replace(/^‹\s*/, "")}
        </span>
      ) : (
        <span>{l}</span>
      )}
      {r && <span className={rOn ? "on" : ""}>{r}</span>}
    </div>
  );
}

export function Who({ k, n }: { k: string; n?: string }) {
  return (
    <div className="mp-who">
      <small>{k}</small>
      <b>{n ?? "Emma S."}</b>
    </div>
  );
}

export const Card = ({ k, v, empty }: { k: string; v: string; empty?: boolean }) => (
  <div className="mp-card">
    <small>{k}</small>
    <span className={empty ? "ph" : ""}>{v}</span>
  </div>
);

export const Carry = ({ k = "Plan from session 5" }: { k?: string }) => (
  <div className="mp-carry">
    <small>{k}</small>
    Try a 10-minute wind-down before bed.
  </div>
);

/* ---------- design review 1: three directions ---------- */

export function R1Notebook() {
  return (
    <Mini>
      <Top l="Cancel" r="Save" rOn />
      <Who k="Tue 14 Mar · 5:00 pm" />
      <div className="mp-chips">
        <span>Blank</span>
        <span>Intake</span>
        <span>Progress</span>
      </div>
      <div className="mp-page">
        Talked about the move to Chicago. Calls with her mother on Sundays are hard. Sleep still patchy, maybe try a
        wind-down routine?
        <span className="ph">Keep writing…</span>
      </div>
    </Mini>
  );
}

export function R1Form() {
  return (
    <Mini>
      <Top l="Cancel" r="Step 1 of 3" />
      <Who k="Progress note" />
      {["Presenting concerns", "Mental status", "Interventions used", "Risk assessment", "Plan"].map((f, i) => (
        <div key={f} className="mp-field">
          <small>{f}</small>
          <span className={i ? "ph" : ""}>{i ? "Required" : "Adjustment after relocation"}</span>
        </div>
      ))}
      <span className="mp-cta">Next: interventions</span>
    </Mini>
  );
}

export function R1Prompts() {
  return (
    <Mini tone="soft">
      <Top l="Sessions" r="Draft saved" rOn />
      <Who k="Session 6 · just ended · Video" />
      <Card k="What we worked on" v="Her move, and the calls home." />
      <Card k="What I noticed" v="Calmer than last week." />
      <Card k="Plan" v="What should happen next?" empty />
      <span className="mp-cta">Finish note</span>
      <small className="mx-priv">Only you can see this note.</small>
    </Mini>
  );
}

/* ---------- design review 2: refining the prompts ---------- */

export function R2Today() {
  return (
    <Mini tone="soft" tab="today">
      <Top l="therapize" r="Tue 14 Mar" />
      <b className="mp-h">Today</b>
      <div className="mp-row">
        <small>9:00</small>
        <b>Ethan M.</b>
        <i className="done">Done</i>
      </div>
      <div className="mp-row">
        <small>11:30</small>
        <b>Olivia K.</b>
        <i className="due">Note due</i>
      </div>
      <div className="mp-row on">
        <small>5:00</small>
        <b>Emma S.</b>
        <i className="due">Note due</i>
      </div>
      <div className="mp-row col">
        <span>
          <small>7:00</small>
          <b>Jacob T.</b>
        </span>
        <div className="mp-carry">
          <small>Plan from last session</small>
          Talk about the new role.
        </div>
      </div>
    </Mini>
  );
}

export function R2Note() {
  return (
    <Mini tone="soft">
      <Top l="Today" r="Draft saved" rOn />
      <Who k="Session 6 · Tue, 5:00 pm" />
      <Carry />
      <Card k="What we worked on" v="Her move, and the calls home." />
      <Card k="What I noticed" v="Calmer than last week." />
      <Card k="Next time" v="Check in on the wind-down." />
      <div className="mp-toggle">
        Share this note with Emma
        <i className="sw" />
      </div>
    </Mini>
  );
}

export function R2Share() {
  return (
    <Mini tone="dim">
      <div className="mp-sheet">
        <span className="grab" />
        <b>Share this note with Emma?</b>
        <small>Emma will see the full note in her app.</small>
        <div className="mp-quote">
          <small>What I noticed</small>
          Calmer than last week. Sleep is still patchy.
        </div>
        <div className="mp-warn">Clinical observations will be visible to the client.</div>
        <div className="mp-btns">
          <span>Keep private</span>
          <span className="pri">Share note</span>
        </div>
      </div>
    </Mini>
  );
}
