import type { Metadata } from "next";
import Link from "next/link";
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
import "../../home.css";
import "../gofundme/case.css";
import "@/components/gofundme/phone.css";
import "@/components/home/covers/covers.css";
import "./therapize.css";
import "./therapize-x.css";
import "./therapize-c.css";

export const metadata: Metadata = {
  title: "Therapize: Helping therapists write session notes between clients",
  description:
    "A practitioner workspace for Therapize, a mental healthcare platform I co-founded. Research, two design reviews, the shipped note-taking flow and every state behind it.",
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
  ["Platforms", "Phone and desktop"],
];

const TLDR = [
  ["What I did", "Led research, two design reviews, interaction and visual design, and handoff for the practitioner workspace, starting with session notes."],
  ["Why it mattered", "Therapize grew only as fast as practitioner hours did. Practitioners took bookings with us but ran their practice in four other apps."],
  ["What shipped", "A private note that opens when a session ends, with last week’s plan in place, three prompts and a separate line for the client."],
  ["What I learned", "In a two-sided marketplace the supply side is a growth lever, and designing the routine around a session matters more than any single screen."],
];

const STATS = [
  { v: "65K+", l: "users" },
  { v: "40", l: "countries" },
  { v: "100+", l: "vetted practitioners" },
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
  { node: <OldCalendar />, t: "Calendar", d: "Sessions, plus a 9 pm block to write them up" },
  { node: <OldChat />, t: "Messages", d: "Reschedules and resource requests, mixed in with family chats" },
  { node: <OldNotebook />, t: "Notes app", d: "Initials only, written hours later, unsure what was agreed" },
  { node: <OldMail />, t: "Email", d: "Searching sent mail to find what each client already has" },
];

const DIRECTIONS = [
  {
    k: "A",
    t: "Open notebook",
    v: "Fastest to start. Every note had a different shape, and notes saved without a client.",
    steps: [
      { node: <A1Index />, t: "Notebook" },
      { node: <R1Notebook />, t: "Blank page" },
      { node: <A3Saved />, t: "Saved, untitled" },
    ],
  },
  {
    k: "B",
    t: "Clinical form",
    v: "Complete, but built for insurance records. Counsellors skipped half the fields and finished on a laptop.",
    steps: [
      { node: <R1Form />, t: "Concerns" },
      { node: <B2Interventions />, t: "Interventions" },
      { node: <B3Risk />, t: "Risk, required" },
    ],
  },
  {
    k: "C",
    t: "Session prompts",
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
  { node: <R2Today />, t: "Today", d: "Due notes flagged, last plan on the next booking" },
  { node: <R2Note />, t: "Note", d: "Last plan opens the note. Plan became Next time" },
  { node: <R2Share />, t: "Share sheet", d: "One toggle shared the whole note" },
  { node: <R2ClientView />, t: "What the client saw", d: "The full note, observations included" },
];

const R2_FEEDBACK = [
  ["Keep", "The carried plan replaced rereading old notes before a session."],
  ["Keep", "A visible due state, plus a third state for notes in progress."],
  ["Change", "Sharing the whole note made practitioners edit what they wrote. The note and what the client receives have to be separate."],
  ["Change", "Three open cards pushed Finish below the fold. Empty prompts should collapse."],
];

const FINAL: Step[] = [
  { node: <F1Today />, t: "Today", d: "Each session with its note state, and the next client’s plan" },
  { node: <F2Prompt />, t: "Session ends", d: "One notification, when the session ends, not at 9 pm" },
  { node: <F3Note />, t: "The note", d: "Last week’s plan on top, three optional prompts" },
  { node: <F4Keyboard />, t: "Writing", d: "Saves as you type, one prompt in focus at a time" },
  { node: <F5ClientLine />, t: "For the client", d: "A separate message, written on purpose" },
  { node: <F6Finished />, t: "Back to Today", d: "Note done, the next session ready" },
];

const LOOPS = [
  { node: <CarryLoop />, t: "The plan arrives first", d: "Last week’s Next time settles in before the prompts, so the session starts where the last one ended." },
  { node: <CollapseLoop />, t: "Empty prompts fold away", d: "Nothing is required. Prompts left empty collapse when the note is finished." },
  { node: <SaveLoop />, t: "Saving, always visible", d: "Every keystroke saves. With no signal, the note is kept on the phone and syncs later." },
  { node: <StatusLoop />, t: "Today counts down", d: "Due, writing and done, so the day ends with every note finished." },
];

const EDGES: Step[] = [
  { node: <EFirst />, t: "First session", d: "No plan yet, so the client’s intake answers take its place" },
  { node: <EOverdue />, t: "Notes left overnight", d: "Yesterday’s notes come first on Today, once, without nagging" },
  { node: <ENoShow />, t: "Client didn’t attend", d: "One tap records it, and last week’s plan carries over" },
  { node: <ELocked />, t: "Finished note", d: "Locked once finished; later updates are added as dated notes" },
  { node: <EOffline />, t: "No connection", d: "Saved on the phone, finished when back online" },
  { node: <EEmpty />, t: "Nothing due", d: "A quiet day says so, and shows what’s next" },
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
  "Test the clinical release with US and UK practices, starting with supervisors and co-sign",
  "Explore an ambient scribe that drafts the three prompts, with the clinician always signing",
];

export default function TherapizeCase() {
  return (
    <div className="home">
      <div className="shell">
        <Sidebar />

        <main id="content" tabIndex={-1} className="main cs tzc">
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
              <h1>Helping therapists write session notes between clients</h1>
              <p>A practitioner workspace for Therapize, a mental healthcare platform I co-founded and designed.</p>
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

          <dl className="cs-stats three">
            {STATS.map((s) => (
              <div key={s.l}>
                <dd>{s.v}</dd>
                <dt>{s.l}</dt>
              </div>
            ))}
          </dl>
          {/* [CONFIRM: what the 65K+ counts and where it comes from] */}
          <p className="tzc-src">Therapize platform totals, February 2021 – July 2023.</p>

          {/* ---------- problem ---------- */}
          <section id="problem" className="cs-sec" aria-labelledby="problem-h">
            <span className="cs-lab">The problem</span>
            <h2 id="problem-h">One practice, run across four apps</h2>
            <p className="cs-lead">
              Practitioners booked clients through Therapize, then left it to do the rest of the job. Sessions lived in a
              calendar, reschedules in chat, notes in a phone&rsquo;s notes app and resources in sent mail. Every switch
              cost minutes they didn&rsquo;t have between clients.
            </p>
            <Flow steps={BEFORE} tone="plain" />

            <span className="cs-lab cs-sub">A day, before and after</span>
            <h3 className="tx-h3">Notes slipped to the end of the day</h3>
            <p className="cs-lead">
              With ten minutes between sessions, notes waited until the last client left. By 9 pm, four sessions blurred
              into one. The goal was to move each note into the gap right after its session.
            </p>
            <DayBars />
          </section>

          <section className="cs-sec" aria-labelledby="research-h">
            <span className="cs-lab">Research</span>
            <h2 id="research-h">Learning how practitioners actually work</h2>
            <p className="cs-lead">
              I interviewed therapists and counsellors on Therapize, sat in on the minutes after their sessions, and
              grouped what I saw into four themes.
            </p>
            <ResearchWall />
            <div className="tx-hmw">
              <small>How might we</small>
              help practitioners finish a useful note in the minutes between clients, without asking them to share more
              than they choose?
            </div>
            <div className="tx-goals">
              {[
                ["Fast", "Finished on a phone, inside the gap between sessions"],
                ["Continuous", "Each session starts where the last one ended"],
                ["Private", "The note stays with the practitioner, always"],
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
            <span className="cs-lab">Landscape</span>
            <h2 id="land-h">How notes tools handle it today</h2>
            <p className="cs-lead">
              Practitioners already knew three kinds of tools. Each got one thing right that we wanted to keep.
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
            <h2 id="r1-h">Three directions, tested as full flows</h2>
            <p className="cs-lead">
              I prototyped each direction end to end and put them in front of practitioners straight after a real session,
              on their own phones.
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
            <span className="cs-lab">Explorations</span>
            <h2 id="ex-h">Where last week&rsquo;s plan should live</h2>
            <p className="cs-lead">
              The plan carried forward was the part practitioners reacted to most. I explored six ways to bring it back.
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

            <h3 className="tx-h3 tx-gap">What the client receives</h3>
            <p className="cs-lead">
              Practitioners wanted to send exercises and resources without exposing the note. Four ways to draw that line.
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
            <h2 id="r2-h">Continuity worked. Sharing didn&rsquo;t.</h2>
            <p className="cs-lead">
              The second review answered three open questions: where the last plan appears, what the client can see, and
              how practitioners know which notes are still due.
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
            <span className="cs-lab">Final design</span>
            <h2 id="final-h">From session end to finished note</h2>
            <p className="cs-lead">
              The shipped flow on a phone. The note opens when the session ends, with last week&rsquo;s plan in place, and
              is done before the next client joins.
            </p>
            <Flow steps={FINAL} tone="mint" />

            <div className="tx-proto">
              <div className="tx-proto-t">
                <span className="cs-lab">Prototype</span>
                <h3 className="tx-h3">Write Emma&rsquo;s note</h3>
                <p>
                  The same flow, working. Open the note from Today, tap the prompts, send Emma something separately, and
                  finish.
                </p>
              </div>
              <ProtoPhone />
            </div>

            <div className="tx-pair">
              <div>
                <span className="cs-lab">What the client sees</span>
                <h3 className="tx-h3">Only what was sent</h3>
                <p>
                  Emma gets the message and the audio in her app, with her next session. Notes are never shown to clients,
                  and the app says so.
                </p>
              </div>
              <div className="tx-pair-p">
                <F5ClientLine />
                <span aria-hidden="true">→</span>
                <ClientApp />
              </div>
            </div>
          </section>

          <section className="cs-sec" aria-labelledby="desk-h">
            <span className="cs-lab">Desktop workspace</span>
            <h2 id="desk-h">The whole practice, on a bigger screen</h2>
            <p className="cs-lead">
              Practitioners who ran sessions on a laptop got the same notes in a wider workspace: the client&rsquo;s
              history as a chain of plans, and a week where every note&rsquo;s state is visible.
            </p>
            <figure className="tx-desk">
              <ClientTimeline />
              <figcaption>
                <b>Client history.</b> Each session links to the next through its plan, with everything sent to the client
                marked in place.
              </figcaption>
            </figure>
            <figure className="tx-desk">
              <WeekView />
              <figcaption>
                <b>Week.</b> Note states on every session, so a missed note shows on Monday, not on Sunday night.
              </figcaption>
            </figure>
          </section>

          {/* ---------- details ---------- */}
          <section id="details" className="cs-sec" aria-labelledby="int-h">
            <span className="cs-lab">Interaction details</span>
            <h2 id="int-h">Small motions that keep a note moving</h2>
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
            <span className="cs-lab">States and edge cases</span>
            <h2 id="edge-h">Designing for the sessions that don&rsquo;t go to plan</h2>
            <p className="cs-lead">
              First sessions, no-shows, notes left overnight and lost signal. Each one has its own screen, so the note
              never becomes a dead end.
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
            <span className="cs-lab">Specs</span>
            <h2 id="spec-h">States, colour and type</h2>
            <p className="cs-lead">
              A small system for engineering: five note states, five colours with one job each, and a prompt card built
              to stay out of the way.
            </p>
            <StateSheet />

            <span className="cs-lab cs-sub">How it changed</span>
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
            <h2 id="clin-h">Designing for clinical practice in the US and UK</h2>
            <p className="cs-lead">
              Practices in the US and UK run on a few shared requirements: measuring symptoms over time, handling risk with
              care, keeping treatment plans and signing notes as legal records. I designed the next release around them as
              working prototypes. None of this shipped before I left.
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
            <span className="cs-lab">01 · Symptom check-ins</span>
            <h2 id="ci-h">Scores arrive with the note, not after it</h2>
            <p className="cs-lead">
              Emma answers a short questionnaire in her app the night before. Her scores land at the top of the note, and the
              full trend sits in her history. Hover the chart to read each session.
            </p>
            <div className="tx-pair">
              <div>
                <span className="cs-lab">Before the session</span>
                <h3 className="tx-h3">Two minutes in the client&rsquo;s app</h3>
                <p>
                  Standard questionnaires, one question per screen. The note opens with both scores and the change since
                  last time, so the session can start from them.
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
            <span className="cs-lab">02 · Safety review</span>
            <h2 id="sf-h">When an answer signals risk</h2>
            <p className="cs-lead">
              The hardest screen in the product. If a check-in answer suggests thoughts of self-harm, the note asks for a
              short review before it can be signed: the clinician&rsquo;s own assessment, a safety plan and follow-up. The
              product never decides risk; it makes sure nothing is missed. Choose High to see the protocol step.
            </p>
            <div className="tx-proto">
              <div className="tx-proto-t">
                <span className="cs-lab">Prototype</span>
                <h3 className="tx-h3">Review, plan, follow up, sign</h3>
                <p>
                  Calm language, one decision per screen, and crisis lines that match where the client lives: 988 in the
                  US, Samaritans in the UK.
                </p>
              </div>
              <SafetyFlow />
            </div>
          </section>

          <section className="cs-sec" aria-labelledby="gl-h">
            <span className="cs-lab">03 · Treatment goals</span>
            <h2 id="gl-h">Every session counts toward a goal</h2>
            <p className="cs-lead">
              Tagging a note with the goals it touched builds the treatment plan as practitioners work, so the 90-day review
              is already half written. Tap the goals in the note.
            </p>
            <GoalsBoard />
          </section>

          <section className="cs-sec" aria-labelledby="co-h">
            <span className="cs-lab">04 · Supervisor co-sign</span>
            <h2 id="co-h">Two clinicians, one record</h2>
            <p className="cs-lead">
              Associates who are still working toward their licence need a supervisor to co-sign each note. Comments sit on
              the exact line, edits are tracked, and the note locks once co-signed. Step through it, or use the button in the
              note.
            </p>
            <CoSign />
          </section>

          <section className="cs-sec" aria-labelledby="fm-h">
            <span className="cs-lab">05 · Clinical formats</span>
            <h2 id="fm-h">Written in plain words, read in SOAP</h2>
            <p className="cs-lead">
              Insurers, NHS services and other clinicians expect standard formats. The same note is laid out as SOAP or DAP
              on export, with each section traced back to the prompt it came from. Practitioners never change how they write.
            </p>
            <FormatView />
          </section>

          <section className="cs-sec" aria-labelledby="to-h">
            <span className="cs-lab">Trade-offs</span>
            <h2 id="to-h">The calls that shaped the product</h2>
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
            <span className="cs-lab">Measuring success</span>
            <h2 id="me-h">What I&rsquo;d hold the work to</h2>
            <p className="cs-lead">
              How I&rsquo;d measure the notes work and the next release, each metric tied to one behaviour. These are definitions, not results.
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
