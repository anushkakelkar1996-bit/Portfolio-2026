import type { Metadata } from "next";
import Link from "next/link";
import { SectionTabs } from "@/components/home/SectionTabs";
import { Sidebar } from "@/components/home/Sidebar";
import { NoteDesk, PhoneNote } from "@/components/therapize/Screens";
import { R1Form, R1Notebook, R1Prompts, R2Note, R2Share, R2Today } from "@/components/therapize/Reviews";
import "../../home.css";
import "../gofundme/case.css";
import "@/components/gofundme/phone.css";
import "@/components/home/covers/covers.css";
import "./therapize.css";

export const metadata: Metadata = {
  title: "Therapize: Helping therapists write session notes between clients",
  description:
    "A practitioner workspace for Therapize, a mental healthcare platform I co-founded. Two design reviews, one shipped note-taking flow.",
};

// Therapize case study, modelled on a research-led case structure: hero with
// role and outcome, at a glance, key decisions, then context, the shift,
// methods, findings, design (two reviews and what shipped) and reflection.
// Career facts come from her LinkedIn. [CONFIRM: methods, findings, review
// feedback and decisions are a draft for her to check; no invented metrics.]

const TABS = [
  { id: "context", label: "Context" },
  { id: "research", label: "Research" },
  { id: "design", label: "Design" },
  { id: "shipped", label: "Shipped" },
  { id: "reflection", label: "Reflection" },
];

const META = [
  ["Role", "Co-founder, senior product designer"],
  ["Team", "2 co-founders, 5 across engineering, product and operations"],
  ["Timeline", "February 2021 – July 2023"],
  ["Outcome", "Shipped on phone and desktop"],
];

const STATS = [
  { v: "65K+", l: "users" },
  { v: "40", l: "countries" },
  { v: "100+", l: "vetted practitioners" },
];

const KEY = [
  ["Notes anchored to sessions", "Every booking carries its note, so a client’s history reads as a timeline."],
  ["Continuity carried forward", "Each note ends with a plan that opens the next session."],
  ["Private by default", "Clinical notes stay with the practitioner; clients get only what is sent on purpose."],
];

const METHODS = [
  ["01", "Practitioner interviews", "How therapists and counsellors on Therapize ran their week."],
  ["02", "After-session walkthroughs", "Watching the minutes between back-to-back sessions."],
  ["03", "Prototype tests", "Each review’s directions, tested on a phone."],
  ["04", "Competitive review", "Practice-management and notes tools practitioners already knew."],
];

const FINDINGS = [
  ["Notes happen in minutes, on a phone", "Most notes were written straight after a session, before the next client joined. Anything slower got postponed to the evening."],
  ["Structure helps, forms don’t", "A blank page gave notes no shape. Clinical forms were built for insurance records and were skipped by counsellors."],
  ["Prep is the hidden cost", "Before a session, finding where the last one ended meant reading old notes in full."],
  ["Privacy shapes what gets written", "If a client might read a note, practitioners wrote less of what they observed."],
];

const NEEDS = [
  ["Sessions and reminders", "Calendar app", "Today"],
  ["Reschedules", "WhatsApp", "Bookings"],
  ["Session notes", "Notebook", "Notes on each session"],
  ["Where we left off", "Memory", "Next time, carried forward"],
  ["Exercises for clients", "Email", "Send to client"],
];

const R1 = [
  { node: <R1Notebook />, t: "A · Open notebook", v: "Fastest to start, but every note had a different shape." },
  { node: <R1Form />, t: "B · Clinical form", v: "Complete, but too heavy for counsellors and slow on a phone." },
  { node: <R1Prompts />, t: "C · Session prompts", v: "Matched how practitioners work: by session, in their own words.", on: true },
];

const R2 = [
  { node: <R2Today />, t: "Today", v: "Notes still due are flagged; the last plan shows on the next booking." },
  { node: <R2Note />, t: "Note", v: "Last session’s plan opens the note. Plan becomes Next time." },
  { node: <R2Share />, t: "Share", v: "One toggle shared the whole note with the client.", warn: true },
];

const R2_FEEDBACK = [
  ["Keep", "The plan carried forward replaced reading old notes before a session."],
  ["Keep", "A visible due state, plus a third state for notes in progress."],
  ["Change", "Sharing the whole note made practitioners edit what they wrote. Notes and what clients receive must be separate."],
  ["Change", "Three open cards pushed Finish below the fold on a phone. Empty prompts collapse."],
];

type Call = { side: "l" | "r"; top: number; hand: string; text: string };

const CALLS: Call[] = [
  { side: "l", top: 196, hand: "Continuity", text: "The plan from the previous session opens the note" },
  { side: "r", top: 270, hand: "Structured prompts", text: "Three optional fields, in the practitioner’s own words" },
  { side: "l", top: 452, hand: "Privacy", text: "Notes stay private; clients see only what is sent" },
  { side: "r", top: 520, hand: "Mobile-first", text: "Completed on a phone between sessions" },
];

const CHANGES = [
  ["Structure", "Blank page, clinical form, session prompts", "Session prompts, each in its own card", "Three optional prompts in one card; empty ones collapse"],
  ["Continuity", "None; prep meant reading old notes", "Last plan in the note and on the next booking", "Next time on Today, in the note and in the client’s history"],
  ["Sharing", "Not considered", "One toggle shares the whole note", "Notes always private; a separate line for the client"],
  ["Note status", "None", "Note due on Today", "Due, writing and done, with autosave"],
  ["Platform", "Phone", "Phone", "Phone, plus a desktop workspace"],
];

const NEXT = [
  "Let practitioners shape their own prompts, for different kinds of practice",
  "Search across a client’s notes by theme, not just by date",
  "Measure time from session end to finished note as the core success metric",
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
          <section className="cs-hero">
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
              <NoteDesk />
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

          <div className="cs-two tzc-glance">
            <div className="cs-prose">
              <span className="cs-lab">At a glance</span>
              <p className="big">
                Therapize connected clients with vetted therapists and counsellors. Practitioners took bookings with us
                but ran their practice everywhere else. I designed the workspace that brought it onto Therapize, starting
                with the task they spent the most time on: session notes.
              </p>
            </div>
            <div className="cs-prose">
              <span className="cs-lab">My role</span>
              <p>
                I co-founded Therapize and led product and design. On this work I owned research, the design reviews,
                interaction and visual design, and handoff to our engineers.
              </p>
            </div>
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
          <p className="tzc-src">Therapize, February 2021 – July 2023.</p>

          <div className="tzc-key">
            <span className="cs-lab">Key decisions</span>
            <div className="cs-three">
              {KEY.map(([t, d], i) => (
                <div key={t} className="tzc-keyc">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <b>{t}</b>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ---------- context + shift ---------- */}
          <section id="context" className="cs-sec" aria-labelledby="context-h">
            <span className="cs-lab">Context</span>
            <h2 id="context-h">A booking platform practitioners worked around</h2>
            <p className="cs-lead">
              We shipped the first version in under two weeks and reached 244K+ impressions in launch week. Demand
              followed quickly; supply did not. Every new client needed an available practitioner, and practitioners
              committed more hours only when they could run their practice on Therapize, not just receive bookings.
            </p>
            <div className="tzc-shift">
              <span className="cs-lab">The shift</span>
              <h3>From a booking tool to a practice workspace</h3>
              <div className="tzc-shift-row">
                <div>
                  <small>The brief</small>
                  Get more practitioners onto Therapize
                </div>
                <span aria-hidden="true">→</span>
                <div className="on">
                  <small>What we changed</small>
                  Make Therapize where practitioners work, starting with session notes
                </div>
              </div>
            </div>
          </section>

          {/* ---------- research ---------- */}
          <section id="research" className="cs-sec" aria-labelledby="research-h">
            <span className="cs-lab">Methods</span>
            <h2 id="research-h">Learning how practitioners actually work</h2>
            <div className="tzc-methods">
              {METHODS.map(([n, t, d]) => (
                <div key={n}>
                  <span>{n}</span>
                  <b>{t}</b>
                  <p>{d}</p>
                </div>
              ))}
            </div>

            <span className="cs-lab cs-sub">Findings</span>
            <div className="cs-twin tzc-find">
              {FINDINGS.map(([t, d]) => (
                <div key={t}>
                  <b>{t}</b>
                  <p>{d}</p>
                </div>
              ))}
            </div>

            <div className="tzc-frag">
              <div className="tzc-frag-t">
                <span className="cs-lab">Tool fragmentation</span>
                <h3>Five needs, five places</h3>
                <p>One practice ran across a calendar, a chat app, a notebook and memory. Each need now has one home.</p>
              </div>
              <div className="tzc-map" role="table" aria-label="Where each practitioner need lived before and on Therapize">
                <div className="tzc-map-r head" role="row">
                  <span role="columnheader">Need</span>
                  <span role="columnheader">Before</span>
                  <span role="columnheader">On Therapize</span>
                </div>
                {NEEDS.map(([n, b, a]) => (
                  <div key={n} className="tzc-map-r" role="row">
                    <span role="cell">{n}</span>
                    <span role="cell" className="was">{b}</span>
                    <span role="cell" className="now">{a}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------- design ---------- */}
          <section id="design" className="cs-sec" aria-labelledby="design-h">
            <span className="cs-lab">Design review 1</span>
            <h2 id="design-h">Three directions for one note</h2>
            <p className="cs-lead">
              The first review compared three ways to write a note on a phone, minutes after a session ends.
            </p>
            <div className="tzc-phones">
              {R1.map((r) => (
                <figure key={r.t} className={r.on ? "on" : ""}>
                  {r.node}
                  <figcaption>
                    <b>{r.t}</b>
                    {r.v}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="tzc-decide">
              <small>Decision</small>
              Take C forward. Keep A&rsquo;s free writing inside each prompt, and turn B&rsquo;s Plan field into a prompt
              that carries into the next session.
            </div>

            <span className="cs-lab tzc-gap">Design review 2</span>
            <h2>Continuity worked. Sharing didn&rsquo;t.</h2>
            <p className="cs-lead">
              The second review answered three open questions: where last session&rsquo;s plan appears, what the client
              can see, and how practitioners know which notes are still due.
            </p>
            <div className="tzc-phones">
              {R2.map((r) => (
                <figure key={r.t} className={r.warn ? "warn" : ""}>
                  {r.node}
                  <figcaption>
                    <b>{r.t}</b>
                    {r.v}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="tzc-fb">
              {R2_FEEDBACK.map(([k, v]) => (
                <div key={v} className={k === "Keep" ? "keep" : "change"}>
                  <small>{k}</small>
                  {v}
                </div>
              ))}
            </div>
          </section>

          {/* ---------- shipped ---------- */}
          <section id="shipped" className="cs-sec" aria-labelledby="shipped-h">
            <span className="cs-lab">What we shipped</span>
            <h2 id="shipped-h">A private note, finished before the next client</h2>
            <p className="cs-lead">
              When a session ends, the note opens with the previous plan in place. Three structured prompts and a
              separate line for the client keep notes quick to write and private by default.
            </p>
            <div className="cs-stage mint tall">
              <div className="cs-phone">
                <PhoneNote />
              </div>
              <Callouts calls={CALLS} />
            </div>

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

          {/* ---------- reflection ---------- */}
          <section id="reflection" className="cs-sec" aria-labelledby="reflection-h">
            <span className="cs-lab">Reflection</span>
            <h2 id="reflection-h">What I learned</h2>
            <div className="cs-two">
              <div className="cs-prose">
                <p className="big">
                  In a two-sided marketplace, the supply side is a growth lever. Designing for the full routine around a
                  session, not a single screen, is what made Therapize somewhere practitioners worked.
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

function Callouts({ calls }: { calls: Call[] }) {
  return (
    <>
      {calls.map((c) => (
        <div key={c.hand} className={`cs-call ${c.side}`} style={{ top: c.top }}>
          <span className="txt">
            <b>{c.hand}</b>
            {c.text}
          </span>
          <span className="arrow" />
          <span className="dash" />
          <span className="dot" />
        </div>
      ))}
    </>
  );
}
