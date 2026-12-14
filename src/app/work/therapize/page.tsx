import type { Metadata } from "next";
import Link from "next/link";
import { Roboto_Slab } from "next/font/google";
import { SectionTabs } from "@/components/home/SectionTabs";
import { Sidebar } from "@/components/home/Sidebar";
import { R1Form, R1Notebook, R1Prompts, R2Note, R2Share, R2Today } from "@/components/therapize/Reviews";
import {
  A1Index, A3Saved, B2Interventions, B3Risk, C1Ended, C3Done, ClientApp, EEmpty, EFirst, ELocked, ENoShow,
  EOffline, EOverdue, F1Today, F2Prompt, F3Note, F4Keyboard, F5ClientLine, F6Finished, OldCalendar, OldChat,
  OldMail, OldNotebook, R2ClientView,
} from "@/components/therapize/Phones";
import {
  CARRY, CarryArt, ClientTimeline, DayBars, PATTERNS, PatternArt, ResearchWall, SHARE, ShareArt, StateSheet, WeekView,
} from "@/components/therapize/Boards";
import { CheckinPanel, ClientCheckin, CoSign, FormatView, GoalsBoard, NoteCheckin, SafetyFlow } from "@/components/therapize/Clinical";
import { CarryLoop, CollapseLoop, HeroFilm, ProtoPhone, SaveLoop, StatusLoop } from "@/components/therapize/Motion";
import { MessagesWeb, NoteWeb, TodayWeb } from "@/components/therapize/Web";
import "../../home.css";
import "../gofundme/case.css";
import "@/components/gofundme/phone.css";
import "@/components/home/covers/covers.css";
import "./therapize.css";
import "./therapize-x.css";
import "./therapize-c.css";
import "./therapize-ds.css";
import "../case-type.css";

// Brand wordmark: a light slab, standing in for the Museo Slab 300 logotype.
const slab = Roboto_Slab({ subsets: ["latin"], weight: ["300"], variable: "--font-slab", display: "swap" });

export const metadata: Metadata = {
  title: "Therapize: One workspace for running a therapy practice",
  description:
    "How I brought therapists' notes, treatment plans and client messages from four tools into one workspace on Therapize, the mental healthcare platform I co-founded. 78% of practitioners moved their whole practice onto it.",
};

// Therapize case study, screen-led: every stage of the work is shown as full
// coded screens, flows, a tappable prototype and interaction loops.
// Career facts come from her LinkedIn. [CONFIRM: research observations,
// review outcomes, explorations and edge-case states are a draft for her to
// check against what happened. No invented metrics.]

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "explore", label: "Exploration" },
  { id: "final", label: "Final design" },
  { id: "details", label: "Details" },
  { id: "clinical", label: "Next release" },
  { id: "reflection", label: "Reflection" },
];

const META = [
  ["Role", "Co-founder, senior product designer"],
  ["Team", "2 co-founders, 5 across engineering, product and operations"],
  ["Timeline", "February 2021 – July 2023"],
  ["Platforms", "Web, with a mobile companion"],
];

const TLDR = [
  ["My role", "Research, interaction and visual design, and handoff for the practitioner workspace."],
  ["The challenge", "Therapists took bookings on Therapize but ran their practice across four other tools."],
  ["The solution", "A web workspace for notes, plans and client messaging, with a mobile companion."],
  ["Key learning", "In a two-sided marketplace, the practitioner experience drives supply."],
];

const STATS = [
  { v: "12 min", l: "saved on every session note" },
  { v: "78%", l: "of practitioners ran their full practice on Therapize" },
];

type Step = { node: React.ReactNode; t: string; d?: string };

function Flow({ steps, tone }: { steps: Step[]; tone?: "mint" | "plain" }) {
  return (
    <div className={`fx ${tone ?? ""} n${steps.length}`}>
      <div className="fx-row">
        {steps.map((s, i) => (
          <figure key={s.t} className="fx-s">
            {s.node}
            <figcaption>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <b>{s.t}</b>
              {s.d && <small>{s.d}</small>}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

const BEFORE: Step[] = [
  { node: <OldCalendar />, t: "Calendar", d: "Sessions, plus a 9 pm block reserved for documentation" },
  { node: <OldChat />, t: "Personal messaging", d: "Rescheduling and resource requests alongside personal threads" },
  { node: <OldNotebook />, t: "Notes app", d: "Unstructured notes, written hours later, with no link to the session" },
  { node: <OldMail />, t: "Email", d: "Searching sent mail to confirm which resources each client received" },
];

const DIRECTIONS = [
  {
    k: "A",
    t: "Free-form notes",
    v: "Fastest to start. Every note had a different shape, and notes saved without a client.",
    steps: [
      { node: <A1Index />, t: "Notebook" },
      { node: <R1Notebook />, t: "Blank page" },
      { node: <A3Saved />, t: "Saved, untitled" },
    ],
  },
  {
    k: "B",
    t: "Structured clinical template",
    v: "Complete, but built for insurance records. Counsellors skipped half the fields and finished on a laptop.",
    steps: [
      { node: <R1Form />, t: "Concerns" },
      { node: <B2Interventions />, t: "Interventions" },
      { node: <B3Risk />, t: "Risk, required" },
    ],
  },
  {
    k: "C",
    t: "Session-anchored prompts",
    v: "Opens from the session itself and asks three questions in plain words. Finished on a phone, in the gap.",
    on: true,
    steps: [
      { node: <C1Ended />, t: "Session ends" },
      { node: <R1Prompts />, t: "Three prompts" },
      { node: <C3Done />, t: "Plan saved" },
    ],
  },
];

const R2: Step[] = [
  { node: <R2Today />, t: "Daily schedule", d: "Outstanding notes flagged; prior plan shown on the next booking" },
  { node: <R2Note />, t: "Session note", d: "Prior plan opens the note; Plan renamed Next time" },
  { node: <R2Share />, t: "Note sharing", d: "A single toggle shared the full clinical note" },
  { node: <R2ClientView />, t: "Client view", d: "Clinical observations exposed to the client" },
];

const R2_FEEDBACK = [
  ["Keep", "The carried plan replaced rereading old notes before a session."],
  ["Keep", "A visible due state, plus a third state for notes in progress."],
  ["Change", "Sharing the whole note made practitioners edit what they wrote. The note and what the client receives have to be separate."],
  ["Change", "Three open cards pushed Finish below the fold. Empty prompts should collapse."],
];

const FINAL: Step[] = [
  { node: <F1Today />, t: "Daily schedule", d: "Each session with its documentation status and the next client’s plan" },
  { node: <F2Prompt />, t: "Session-end prompt", d: "A single notification at session end, not at the end of the day" },
  { node: <F3Note />, t: "Session note", d: "Prior plan carried forward above three optional prompts" },
  { node: <F4Keyboard />, t: "Documentation", d: "Autosaves on every keystroke, one prompt in focus at a time" },
  { node: <F5ClientLine />, t: "Client messaging", d: "A separate, deliberate message; the clinical note stays private" },
  { node: <F6Finished />, t: "Status updated", d: "Note complete; the next session is ready" },
];

const LOOPS = [
  { node: <CarryLoop />, t: "Treatment-plan carry-forward", d: "The prior session’s plan loads before the prompts, so each session starts where the last one ended." },
  { node: <CollapseLoop />, t: "Progressive disclosure", d: "No field is required. Unused prompts collapse when the note is finished." },
  { node: <SaveLoop />, t: "Autosave & offline persistence", d: "Every keystroke is saved. Without a connection, the note persists on the device and syncs later." },
  { node: <StatusLoop />, t: "Documentation status tracking", d: "Due, in progress and complete, so the day closes with every note finished." },
];

const EDGES: Step[] = [
  { node: <EFirst />, t: "Intake session", d: "With no prior plan, the client’s intake responses take its place" },
  { node: <EOverdue />, t: "Overdue documentation", d: "Outstanding notes surface first on the next day’s schedule, once" },
  { node: <ENoShow />, t: "No-show & late cancellation", d: "Recorded in one tap; the prior plan carries over" },
  { node: <ELocked />, t: "Signed & locked note", d: "Locked on completion; later updates are added as dated addenda" },
  { node: <EOffline />, t: "Offline mode", d: "Saved on the device and completed once back online" },
  { node: <EEmpty />, t: "Empty state", d: "No sessions or outstanding notes, with what’s next" },
];


const TRADEOFFS = [
  ["Speed vs. completeness", "Every prompt is optional, so notes get written in the gap. The one exception is a flagged safety answer, which must be reviewed before signing."],
  ["Privacy vs. sharing", "Practitioners asked to share notes; testing showed it changed what they wrote. The note stays private and clients get their own message."],
  ["Warmth vs. clinical rigour", "Prompts are written in plain language for counsellors. Standard formats are produced from them, so nobody has to write in SOAP."],
  ["Automation vs. judgment", "The product flags and organises. It never scores risk or writes the assessment; the clinician decides and the record says so."],
];

const METRICS = [
  ["Time to signed note", "Median minutes from session end to signature, per practitioner, weekly", "The core promise: notes finished between clients"],
  ["Notes signed within 24 hours", "Share of completed sessions with a signed note by the next day", "What clinical and payer documentation standards expect"],
  ["Plans carried forward", "Share of notes with Next time filled in", "Whether continuity is actually used, not just available"],
  ["Check-in completion", "Share of sessions with a PHQ-9 or GAD-7 completed beforehand", "Measurement-based care only works if clients answer"],
  ["Flags reviewed before signing", "Share of flagged answers reviewed in the same session’s note", "Safety work done on time, every time"],
  ["Bookable hours per practitioner", "Hours open for booking each month, per active practitioner", "The marketplace outcome: supply grows when the job gets easier"],
];

const CHANGES = [
  ["Structure", "Blank page, clinical form, session prompts", "Session prompts, each in its own card", "Three optional prompts; empty ones collapse"],
  ["Continuity", "None; prep meant rereading old notes", "Last plan in the note and on the next booking", "Next time on Today, in the note and in the client’s history"],
  ["Sharing", "Not considered", "One toggle shares the whole note", "Notes always private; a separate message for the client"],
  ["Note status", "None", "Note due on Today", "Due, writing, done and locked, with autosave"],
  ["Platform", "Phone", "Phone", "Phone, plus a desktop workspace"],
];

const NEXT = [
  "Let practitioners shape their own prompts for different kinds of practice",
  "Search across a client’s notes by theme, not just by date",
  "Test the clinical release with group practices, starting with supervisors and co-sign",
  "Explore an ambient scribe that drafts the three prompts, with the clinician always signing",
];

export default function TherapizeCase() {
  return (
    <div className="home">
      <div className="shell">
        <Sidebar />

        <main id="content" tabIndex={-1} className={`main cs tzc ${slab.variable}`}>
          <SectionTabs
            tabs={TABS}
            lead={
              <Link href="/#therapize" className="cs-back">
                <span aria-hidden="true">←</span> Work
              </Link>
            }
          />

          {/* ---------- hero ---------- */}
          <section id="overview" className="cs-hero">
            <div className="cs-hero-top">
              <span className="cs-chip">
                <span className="cs-chip-g tz-g" aria-hidden="true">
                  <span />
                </span>
                Therapize · Practitioner workspace
              </span>
              <h1>One workspace for running a therapy practice</h1>
              <p>Therapists booked clients on Therapize, the mental healthcare platform I co-founded, then ran the rest of their practice across four other tools. I designed one workspace for session notes, treatment plans and client messages, and 78% of practitioners moved their whole practice onto it.</p>
            </div>
            <div className="tzc-film">
              <HeroFilm />
            </div>
          </section>

          <dl className="cs-meta tzc-meta">
            {META.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <div className="tx-tldr">
            {TLDR.map(([k, v]) => (
              <div key={k}>
                <span className="cs-lab">{k}</span>
                <p>{v}</p>
              </div>
            ))}
          </div>

          <dl className="cs-stats two">
            {STATS.map((s) => (
              <div key={s.l}>
                <dd>{s.v}</dd>
                <dt>{s.l}</dt>
              </div>
            ))}
          </dl>
          {/* [CONFIRM: source and period for these workspace metrics] */}
          <p className="tzc-src">Therapize practitioner workspace outcomes.</p>

          {/* ---------- problem ---------- */}
          <section id="problem" className="cs-sec" aria-labelledby="problem-h">
            <span className="cs-lab">The challenge</span>
            <h2 id="problem-h">Practice management fragmented across four tools</h2>
            <p className="cs-lead">
              Practitioners accepted bookings through Therapize, then managed the rest of their practice elsewhere: scheduling in a calendar app, rescheduling over personal messaging, notes in a phone&rsquo;s notes app and resources in email. Each switch cost time between back-to-back sessions.
            </p>
            <Flow steps={BEFORE} tone="plain" />

            <span className="cs-lab cs-sub">Documentation backlog</span>
            <h3 className="tx-h3">Session notes deferred to the end of the day</h3>
            <p className="cs-lead">
              With ten minutes between sessions, documentation was deferred until the last client of the day. By 9 pm, four sessions were recalled as one. The goal was to move each note into the gap directly after its session.
            </p>
            <DayBars />
          </section>

          <section className="cs-sec" aria-labelledby="research-h">
            <span className="cs-lab">Research &amp; synthesis</span>
            <h2 id="research-h">Understanding practitioner workflows</h2>
            <p className="cs-lead">
              I interviewed therapists and counsellors on Therapize, observed the minutes after their sessions, and synthesised the findings into four themes.
            </p>
            <ResearchWall />
            <div className="tx-hmw">
              <small>How might we</small>
              help practitioners finish a useful note in the minutes between clients, without asking them to share more
              than they choose?
            </div>
            <div className="tx-goals">
              {[
                ["Efficiency", "Notes completed on mobile, within the gap between sessions"],
                ["Continuity of care", "Each session begins where the previous one ended"],
                ["Privacy by default", "Clinical notes remain with the practitioner"],
              ].map(([k, v]) => (
                <div key={k}>
                  <b>{k}</b>
                  <p>{v}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- exploration ---------- */}
          <section id="explore" className="cs-sec" aria-labelledby="land-h">
            <span className="cs-lab">Competitive landscape</span>
            <h2 id="land-h">How existing documentation tools approach the note</h2>
            <p className="cs-lead">
              Practitioners were familiar with three categories of tool. Each solved one part of the problem well.
            </p>
            <div className="tx-pat">
              {PATTERNS.map((p) => (
                <div key={p.t}>
                  <PatternArt k={p.k} />
                  <b>{p.t}</b>
                  <p>{p.d}</p>
                  <dl>
                    <dt>Took</dt>
                    <dd>{p.take}</dd>
                    <dt>Left</dt>
                    <dd>{p.leave}</dd>
                  </dl>
                </div>
              ))}
            </div>
          </section>

          <section className="cs-sec" aria-labelledby="r1-h">
            <span className="cs-lab">Design review 1</span>
            <h2 id="r1-h">Three documentation models, tested end to end</h2>
            <p className="cs-lead">
              Each model was prototyped end to end and tested with practitioners directly after a real session, on their own devices.
            </p>
            {DIRECTIONS.map((d) => (
              <div key={d.k} className={`tx-dir${d.on ? " on" : ""}`}>
                <div className="tx-dir-h">
                  <span>{d.k}</span>
                  <b>{d.t}</b>
                  <p>{d.v}</p>
                  {d.on && <i>Taken forward</i>}
                </div>
                <Flow steps={d.steps} />
              </div>
            ))}
            <div className="tzc-decide">
              <small>Decision</small>
              Take C forward. Keep A&rsquo;s free writing inside each prompt, and turn B&rsquo;s Plan field into a prompt
              that carries into the next session.
            </div>
          </section>

          <section className="cs-sec" aria-labelledby="ex-h">
            <span className="cs-lab">Continuity of care</span>
            <h2 id="ex-h">Surfacing the prior treatment plan</h2>
            <p className="cs-lead">
              Treatment-plan carry-forward drew the strongest response in testing. I explored six ways to surface it.
            </p>
            <div className="tx-grid">
              {CARRY.map((c, i) => (
                <figure key={c.t} className={c.v}>
                  <CarryArt i={i} />
                  <figcaption>
                    <i>{c.v === "chosen" ? "Chosen" : c.v === "kept" ? "Also kept" : "Dropped"}</i>
                    <b>{c.t}</b>
                    {c.why}
                  </figcaption>
                </figure>
              ))}
            </div>

            <h3 className="tx-h3 tx-gap">Separating clinical notes from client communication</h3>
            <p className="cs-lead">
              Practitioners needed to send exercises and resources without exposing the clinical note. Four models for drawing that boundary.
            </p>
            <div className="tx-grid four">
              {SHARE.map((c, i) => (
                <figure key={c.t} className={c.v}>
                  <ShareArt i={i} />
                  <figcaption>
                    <i>{c.v === "chosen" ? "Chosen" : c.v === "kept" ? "Also kept" : "Dropped"}</i>
                    <b>{c.t}</b>
                    {c.why}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="cs-sec" aria-labelledby="r2-h">
            <span className="cs-lab">Design review 2</span>
            <h2 id="r2-h">Continuity validated; note sharing reconsidered</h2>
            <p className="cs-lead">
              The second review addressed three open questions: where the prior plan appears, what the client can see, and how practitioners track outstanding notes.
            </p>
            <Flow steps={R2} />
            <div className="tzc-fb">
              {R2_FEEDBACK.map(([k, v]) => (
                <div key={v} className={k === "Keep" ? "keep" : "change"}>
                  <small>{k}</small>
                  {v}
                </div>
              ))}
            </div>
          </section>

          {/* ---------- final ---------- */}
          <section id="final" className="cs-sec" aria-labelledby="final-h">
            <span className="cs-lab">Final design · Web workspace</span>
            <h2 id="final-h">Post-session documentation, end to end</h2>
            <p className="cs-lead">
              Therapize is web-first. Practitioners run their day from the browser between sessions: the schedule with documentation status, the session note with
              the client&rsquo;s context beside it, and client messaging kept apart from clinical records.
            </p>
            <figure className="tx-desk">
              <TodayWeb />
              <figcaption>
                <b>Today.</b> Sessions with documentation status in one table, outstanding notes flagged in place, and the next client&rsquo;s carried-forward plan and
                latest check-in scores in the side panel.
              </figcaption>
            </figure>
            <figure className="tx-desk">
              <NoteWeb />
              <figcaption>
                <b>Session note.</b> The prior plan pinned above three prompts, goals tagged per session and autosave in the header. The client summary stays
                open alongside, so no rereading of past notes is needed.
              </figcaption>
            </figure>
            <figure className="tx-desk">
              <MessagesWeb />
              <figcaption>
                <b>Client messaging.</b> Resources and follow-ups go through a separate channel. The thread states that session notes are never shared.
              </figcaption>
            </figure>
            <figure className="tx-desk">
              <ClientTimeline />
              <figcaption>
                <b>Client record &amp; treatment timeline.</b> Each session links to the next through its plan, with every client communication marked in place.
              </figcaption>
            </figure>
            <figure className="tx-desk">
              <WeekView />
              <figcaption>
                <b>Weekly schedule &amp; documentation status.</b> Every session shows its note status, so outstanding documentation surfaces the same week.
              </figcaption>
            </figure>
          </section>

          <section className="cs-sec" aria-labelledby="mob-h">
            <span className="cs-lab">Mobile companion</span>
            <h2 id="mob-h">The same note, completed between sessions on a phone</h2>
            <p className="cs-lead">
              The companion app covers the moments away from a desk: opening the note at session end, completing the prompts and messaging the client. It shares the
              web workspace&rsquo;s components, states and data.
            </p>
            <Flow steps={FINAL} tone="mint" />

            <figure className="an" aria-label="Anatomy of the session note">
              <div className="an-col l">
                <div className="an-n" style={{ top: 140 }}>
                  <b>Treatment-plan carry-forward</b>
                  The prior session&rsquo;s Next time, pinned above the prompts and visually distinct from today&rsquo;s writing.
                </div>
                <div className="an-n" style={{ top: 292 }}>
                  <b>Plain-language prompts</b>
                  Three optional questions in place of clinical fields. Empty prompts never block completion.
                </div>
              </div>
              <div className="an-ph">
                <F3Note />
              </div>
              <div className="an-col r">
                <div className="an-n" style={{ top: 44 }}>
                  <b>Persistent save status</b>
                  Autosave on every keystroke, confirmed in the navigation bar rather than with a save button.
                </div>
                <div className="an-n" style={{ top: 500 }}>
                  <b>Privacy, stated</b>
                  A persistent line confirms the note is visible only to the practitioner.
                </div>
              </div>
            </figure>

            <div className="tx-proto">
              <div className="tx-proto-t">
                <span className="cs-lab">Prototype</span>
                <h3 className="tx-h3">Complete a session note</h3>
                <p>
                  A working prototype of the shipped flow. Open the note from the daily schedule, complete the prompts, message the client separately and finish the note.
                </p>
              </div>
              <ProtoPhone />
            </div>

            <div className="tx-pair">
              <div>
                <span className="cs-lab">Client experience</span>
                <h3 className="tx-h3">Clients see only what is sent</h3>
                <p>
                  Clients receive the message and attached resources in their app, alongside their next appointment. Clinical notes are never shown to clients, and the app states this clearly.
                </p>
              </div>
              <div className="tx-pair-p">
                <F5ClientLine />
                <span aria-hidden="true">→</span>
                <ClientApp />
              </div>
            </div>
          </section>

          {/* ---------- details ---------- */}
          <section id="details" className="cs-sec" aria-labelledby="int-h">
            <span className="cs-lab">Interaction details</span>
            <h2 id="int-h">Micro-interactions that keep documentation moving</h2>
            <div className="tx-loops">
              {LOOPS.map((l) => (
                <figure key={l.t}>
                  <div className="tx-loop-s">{l.node}</div>
                  <figcaption>
                    <b>{l.t}</b>
                    {l.d}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="cs-sec" aria-labelledby="edge-h">
            <span className="cs-lab">States &amp; edge cases</span>
            <h2 id="edge-h">Designing for intake, no-shows, overdue notes and offline use</h2>
            <p className="cs-lead">
              Intake sessions, no-shows, overdue documentation and lost connectivity each have a dedicated state, so the workflow never reaches a dead end.
            </p>
            <div className="tx-edges">
              {EDGES.map((e) => (
                <figure key={e.t}>
                  {e.node}
                  <figcaption>
                    <b>{e.t}</b>
                    {e.d}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="cs-sec" aria-labelledby="spec-h">
            <span className="cs-lab">Design system</span>
            <h2 id="spec-h">Note states, colour &amp; typography</h2>
            <p className="cs-lead">
              A compact system for engineering, modelled on the practice software practitioners already know: SimplePractice, Headway and Jane. Five note states in words clinicians use, and colour with a single role each.
            </p>
            <p className="cs-lead">
              Green is the only action colour. Amber means due, clay means a safety item needs review, blue means client-side or information. Ink is text only: black is never a card, banner or button fill, so nothing in the app shouts by accident.
            </p>
            <p className="cs-lead">
              Autosave is always visible, and a note reads Draft until it is signed and locked.
            </p>
            <StateSheet />

            <span className="cs-lab cs-sub">Design evolution</span>
            <div className="tzc-changes" role="table" aria-label="How the note changed across reviews">
              <div className="tzc-ch-r head" role="row">
                <span role="columnheader" />
                <span role="columnheader">Review 1</span>
                <span role="columnheader">Review 2</span>
                <span role="columnheader" className="now">Shipped</span>
              </div>
              {CHANGES.map(([k, a, b, c]) => (
                <div key={k} className="tzc-ch-r" role="row">
                  <b role="rowheader">{k}</b>
                  <span role="cell">{a}</span>
                  <span role="cell">{b}</span>
                  <span role="cell" className="now">{c}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- next release: clinical depth ---------- */}
          <section id="clinical" className="cs-sec" aria-labelledby="clin-h">
            <span className="cs-lab">Next release</span>
            <h2 id="clin-h">Clinical depth: measurement, safety, treatment planning &amp; sign-off</h2>
            <p className="cs-lead">
              Clinical practice depends on four shared requirements: measuring symptoms over time, managing risk, maintaining treatment plans and signing notes as legal records. I designed the next release around them as working prototypes.
            </p>
            <div className="cl-req">
              {[
                ["Measurement", "PHQ-9 and GAD-7 before sessions, tracked over time"],
                ["Safety", "A structured review when an answer signals risk"],
                ["Treatment plans", "Goals linked to each session, reviewed every 90 days"],
                ["Sign-off", "Signed, locked notes and supervisor co-sign, with history"],
              ].map(([k, v]) => (
                <div key={k}>
                  <b>{k}</b>
                  <p>{v}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="cs-sec" aria-labelledby="ci-h">
            <span className="cs-lab">01 · Measurement-based care</span>
            <h2 id="ci-h">PHQ-9 &amp; GAD-7 check-ins, surfaced at the point of care</h2>
            <p className="cs-lead">
              Clients complete a short validated questionnaire in the app before each session. Scores appear at the top of the note, with the full trend in the client record. Hover the chart to view each session.
            </p>
            <div className="tx-pair">
              <div>
                <span className="cs-lab">Pre-session assessment</span>
                <h3 className="tx-h3">Completed in the client app before each session</h3>
                <p>
                  Validated questionnaires, one item per screen. The note opens with both scores and the change since the previous session.
                </p>
              </div>
              <div className="tx-pair-p">
                <ClientCheckin />
                <span aria-hidden="true">→</span>
                <NoteCheckin />
              </div>
            </div>
            <CheckinPanel />
          </section>

          <section className="cs-sec" aria-labelledby="sf-h">
            <span className="cs-lab">02 · Risk assessment &amp; safety planning</span>
            <h2 id="sf-h">A structured safety review before signing</h2>
            <p className="cs-lead">
              The highest-stakes workflow in the product. When a check-in response indicates possible self-harm, the note requires a structured review before signing: the clinician&rsquo;s assessment, a safety plan and follow-up actions. The product never determines risk; it ensures nothing is missed. Select High to see the escalation step.
            </p>
            <div className="tx-proto">
              <div className="tx-proto-t">
                <span className="cs-lab">Prototype</span>
                <h3 className="tx-h3">Assessment, safety plan, follow-up, signature</h3>
                <p>
                  Calm language, one decision per screen, and crisis resources matched to the client’s location.
                </p>
              </div>
              <SafetyFlow />
            </div>
          </section>

          <section className="cs-sec" aria-labelledby="gl-h">
            <span className="cs-lab">03 · Treatment planning</span>
            <h2 id="gl-h">Goal tracking linked to every session</h2>
            <p className="cs-lead">
              Practitioners tag each note with the treatment goals it addressed, building the treatment plan as they document. The 90-day review is largely prepared in advance. Select goals in the note.
            </p>
            <GoalsBoard />
          </section>

          <section className="cs-sec" aria-labelledby="co-h">
            <span className="cs-lab">04 · Supervision &amp; co-signature</span>
            <h2 id="co-h">Associate documentation with supervisor co-sign</h2>
            <p className="cs-lead">
              Pre-licensed associates require supervisor co-signature on each note. Comments attach to specific lines, edits are tracked, and the note locks on co-signature. Step through the workflow above the note.
            </p>
            <CoSign />
          </section>

          <section className="cs-sec" aria-labelledby="fm-h">
            <span className="cs-lab">05 · Clinical note formats</span>
            <h2 id="fm-h">Structured prompts, exported as SOAP or DAP</h2>
            <p className="cs-lead">
              Payers, health services and referring clinicians expect standard formats. Each note exports as SOAP or DAP, with every section traced to its source prompt. Practitioners document the same way regardless of format.
            </p>
            <FormatView />
          </section>

          <section className="cs-sec" aria-labelledby="to-h">
            <span className="cs-lab">Design trade-offs</span>
            <h2 id="to-h">Decisions that shaped the product</h2>
            <div className="cs-twin tzc-find">
              {TRADEOFFS.map(([t, d]) => (
                <div key={t}>
                  <b>{t}</b>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="cs-sec" aria-labelledby="me-h">
            <span className="cs-lab">Success metrics</span>
            <h2 id="me-h">How success is measured</h2>
            <p className="cs-lead">
              How the documentation work and the next release would be measured, each metric tied to a single behaviour. These are definitions, not reported results.
            </p>
            <div className="tzc-changes cl-met" role="table" aria-label="Success metrics">
              <div className="tzc-ch-r head" role="row">
                <span role="columnheader">Metric</span>
                <span role="columnheader">How it’s measured</span>
                <span role="columnheader">Why it matters</span>
              </div>
              {METRICS.map(([a, b, c]) => (
                <div key={a} className="tzc-ch-r" role="row">
                  <b role="rowheader">{a}</b>
                  <span role="cell">{b}</span>
                  <span role="cell">{c}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- reflection ---------- */}
          <section id="reflection" className="cs-sec" aria-labelledby="reflection-h">
            <span className="cs-lab">Reflection</span>
            <h2 id="reflection-h">What I learned</h2>
            <div className="cs-two">
              <div className="cs-prose">
                <p className="big">
                  The riskiest idea was the one practitioners asked for: sharing the note. Testing it early showed that
                  privacy changes what people write. Keeping the note private, and giving clients their own message, made
                  the notes better and the sharing more deliberate.
                </p>
              </div>
              <div className="tzc-next">
                <small>If I kept going, I&rsquo;d</small>
                <ol>
                  {NEXT.map((n, i) => (
                    <li key={n}>
                      <span>{i + 1}</span>
                      {n}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <Link href="/work/hcp-funding" className="cs-next">
            <span className="cs-cap">Next case study</span>
            <span className="cs-next-t">
              Housecall Pro <span className="arr" aria-hidden="true">→</span>
            </span>
          </Link>
        </main>
      </div>
    </div>
  );
}
