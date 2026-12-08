import type { Metadata } from "next";
import Link from "next/link";
import { SectionTabs } from "@/components/home/SectionTabs";
import { Sidebar } from "@/components/home/Sidebar";
import { NoteDesk, PhoneNote } from "@/components/therapize/Screens";
import "../../home.css";
import "../gofundme/case.css";
import "@/components/gofundme/phone.css";
import "@/components/home/covers/covers.css";
import "./therapize.css";

export const metadata: Metadata = {
  title: "Therapize: Designing practitioner session notes",
  description:
    "Designing Therapize's practitioner workspace and session notes, as the platform grew to 65K+ users across 40 countries.",
};

// Therapize case study, inside the homepage shell, on the GoFundMe case system.
// Career facts (dates, team, 65K+ users, 40 countries, 100+ practitioners,
// MVP in under 2 weeks, 244K+ first-week impressions, 10+ publications) come
// from her LinkedIn. [CONFIRM: the practitioner research findings, the
// explored directions and the decisions are a draft for her to check.]

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "final", label: "Final design" },
  { id: "results", label: "Results" },
];

const STATS = [
  { v: "65K+", l: "users" },
  { v: "40", l: "countries" },
  { v: "100+", l: "vetted practitioners" },
  { v: "< 2 wks", l: "to ship the MVP" },
];

const BEFORE = [
  ["Calendar app", "Sessions and reminders"],
  ["WhatsApp", "Reschedules and check-ins"],
  ["Notebook", "Session notes"],
  ["Word docs", "Intake and history"],
];

const GOALS = [
  "Write a session note in the few minutes before the next client",
  "Walk into every session knowing where you left off",
  "Keep notes private to the practitioner by default",
];

type Decision = {
  n: string;
  h: string;
  p: string;
  tried: { l: string; node: React.ReactNode };
  chose: { l: string; node: React.ReactNode };
  gave: string;
};

const DECISIONS: Decision[] = [
  {
    n: "01",
    h: "Notes anchored to sessions",
    p: "Practitioners organise their work by session, not by document. Every booking carries its own note, and each client’s history reads as a timeline of sessions.",
    tried: {
      l: "A separate notes section",
      node: (
        <div className="tzm">
          <b>Notes</b>
          <span className="tzm-doc">Riya – March.docx</span>
          <span className="tzm-doc">Riya – Feb.docx</span>
          <span className="tzm-doc">Untitled note</span>
        </div>
      ),
    },
    chose: {
      l: "A note on every session",
      node: (
        <div className="tzm">
          <b>Riya S.</b>
          <span className="tzm-row on">Session 6 · Tue 14 Mar <i>Note</i></span>
          <span className="tzm-row">Session 5 · Tue 7 Mar <i>Note</i></span>
          <span className="tzm-row">Session 4 · Tue 28 Feb <i>Note</i></span>
        </div>
      ),
    },
    gave: "A free-form notes space, which some practitioners preferred.",
  },
  {
    n: "02",
    h: "Structured prompts over clinical forms",
    p: "A blank page offered no structure; a full clinical form added friction. Three short, optional prompts give every note a consistent shape without slowing practitioners down.",
    tried: {
      l: "A full clinical form",
      node: (
        <div className="tzm">
          <span className="tzm-f">Presenting concerns</span>
          <span className="tzm-f">Mental status</span>
          <span className="tzm-f">Interventions used</span>
          <span className="tzm-f">Risk assessment</span>
          <span className="tzm-f">Plan</span>
        </div>
      ),
    },
    chose: {
      l: "Three prompts",
      node: (
        <div className="tzm">
          <span className="tzm-p"><small>What we worked on</small>Her move, and the calls home.</span>
          <span className="tzm-p"><small>What I noticed</small>Calmer than last week.</span>
          <span className="tzm-p"><small>Next time</small>Check in on the wind-down.</span>
        </div>
      ),
    },
    gave: "Granular fields that would have supported search and reporting.",
  },
  {
    n: "03",
    h: "Continuity carried forward",
    p: "Each note ends with a plan for the next session. That plan resurfaces on the daily schedule and at the top of the next note, turning session prep into a glance rather than a search.",
    tried: {
      l: "Search past notes",
      node: (
        <div className="tzm">
          <span className="tzm-search">Search Riya&rsquo;s notes…</span>
          <span className="tzm-doc">3 results for “sleep”</span>
        </div>
      ),
    },
    chose: {
      l: "Carried into the next session",
      node: (
        <div className="tzm">
          <span className="tzm-row on">7:00 pm · Kabir T.</span>
          <span className="tzm-carry"><small>Next time</small>Talk about the new role.</span>
        </div>
      ),
    },
    gave: "Surfacing the full previous note, which was too much to read between back-to-back sessions.",
  },
  {
    n: "04",
    h: "Private by default, shared by choice",
    p: "Clinical notes belong to the practitioner. Anything meant for the client, such as an exercise or a reading, lives in a separate field the practitioner explicitly chooses to share.",
    tried: {
      l: "Notes the client can see",
      node: (
        <div className="tzm">
          <span className="tzm-p"><small>Visible to Riya</small>Calmer than last week. Sleep is still patchy.</span>
          <span className="tzm-warn">Practitioners wrote less</span>
        </div>
      ),
    },
    chose: {
      l: "A separate share line",
      node: (
        <div className="tzm">
          <span className="tzm-lock">Only you can see this note</span>
          <span className="tzm-share"><i className="tzd-sw on"><span /></i>Share with Riya: wind-down audio</span>
        </div>
      ),
    },
    gave: "Automatic session summaries for clients.",
  },
];

type Call = { side: "l" | "r"; top: number; hand: string; text: string };

const CALLS: Call[] = [
  { side: "l", top: 196, hand: "Continuity", text: "The plan from the previous session opens the note" },
  { side: "r", top: 270, hand: "Structured prompts", text: "Three optional fields, written in the practitioner’s own words" },
  { side: "l", top: 452, hand: "Privacy", text: "Notes stay private; clients see only what is shared" },
  { side: "r", top: 520, hand: "Mobile-first", text: "Designed to be completed on a phone between sessions" },
];

const IMPACT = [
  { v: "65K+", l: "users", p: "Across 40 countries" },
  { v: "100+", l: "vetted practitioners", p: "Running sessions on the platform" },
  { v: "244K+", l: "impressions in launch week", p: "MVP shipped in under 2 weeks" },
  { v: "10+", l: "press features", p: "Coverage across leading publications" },
];

const LEARN = [
  "In a two-sided marketplace, the supply-side experience is a growth lever.",
  "Designing for the full workflow, not individual screens.",
  "Shipping an MVP in under two weeks sharpened every prioritisation call.",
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
                Therapize · Practitioner workspace · 2021 – 2023
              </span>
              <h1>Designing Therapize&rsquo;s practitioner notes</h1>
              <p>
                Designed Therapize&rsquo;s practitioner workspace end to end, from the daily schedule to session notes,
                consolidating scattered notebooks and documents into one place to run a practice.
              </p>
            </div>
            <div className="tzc-film">
              <NoteDesk />
            </div>
          </section>

          <dl className="cs-stats">
            {STATS.map((s) => (
              <div key={s.l}>
                <dd>{s.v}</dd>
                <dt>{s.l}</dt>
              </div>
            ))}
          </dl>
          {/* [CONFIRM: what the 65K+ counts and where it comes from] */}
          <p className="tzc-src">Therapize, February 2021 – July 2023.</p>

          {/* ---------- overview ---------- */}
          <section id="overview" className="cs-sec" aria-labelledby="overview-h">
            <span className="cs-lab">Overview</span>
            <h2 id="overview-h">Supply was the constraint on growth</h2>
            <div className="cs-two">
              <div className="cs-prose">
                <p className="big">
                  Therapize is a two-sided mental healthcare platform connecting clients with vetted therapists and
                  counsellors. I co-founded it in 2021 and led product and design.
                </p>
                <p>
                  We shipped the MVP in under two weeks and reached 244K+ impressions in launch week. Demand followed
                  quickly; supply did not. Every new client needed an available practitioner, and practitioners committed
                  more hours only when they could run their practice on Therapize, not just receive bookings.
                </p>
                <p>I focused on the practitioner workspace, starting with the most time-consuming and least supported task: session notes.</p>
              </div>
              <figure className="cs-v1">
                <span className="cs-cap">A practitioner&rsquo;s toolkit before Therapize</span>
                <div className="tzc-before">
                  {BEFORE.map(([a, b], i) => (
                    <div key={a} className="cs-float" style={{ "--r": `${[-2, 1.5, -1, 2][i]}deg` } as React.CSSProperties}>
                      <b>{a}</b>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
                <figcaption>Four disconnected tools, with the most sensitive records kept on paper.</figcaption>
              </figure>
            </div>
            <dl className="cs-meta">
              <div>
                <dt>Role</dt>
                <dd>Co-founder, senior product designer</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>February 2021 – July 2023</dd>
              </div>
              <div>
                <dt>Team</dt>
                <dd>Me, my co-founder, and a team of 5 across engineering, product and operations</dd>
              </div>
              <div>
                <dt>Responsibilities</dt>
                <dd>Research, product strategy, interaction and visual design, brand, hiring</dd>
              </div>
            </dl>
          </section>

          {/* ---------- challenge ---------- */}
          <section id="problem" className="cs-sec" aria-labelledby="problem-h">
            <span className="cs-lab">Problem</span>
            <h2 id="problem-h">The core problems</h2>
            <div className="cs-three">
              <div className="cs-prob">
                <div className="cs-prob-art tzc-art">
                  <div className="cs-float tzc-scrap a">Riya – sleep, calls home</div>
                  <div className="cs-float tzc-scrap b">Arjun: follow up?</div>
                  <div className="cs-float tzc-scrap c">Tue 6pm – ask about job</div>
                </div>
                <div className="cs-prob-t">
                  <b>01 · Fragmented records</b>
                  <span>Notes were spread across notebooks, phone notes and documents, written whenever time allowed.</span>
                </div>
              </div>
              <div className="cs-prob">
                <div className="cs-prob-art tzc-art">
                  <div className="cs-float tzc-ask">7:00 pm · Kabir T.</div>
                  <div className="cs-float tzc-ask q">What did we say we&rsquo;d pick up?</div>
                </div>
                <div className="cs-prob-t">
                  <b>02 · No continuity between sessions</b>
                  <span>With minutes between clients, recalling where the last session ended meant searching through old notes.</span>
                </div>
              </div>
              <div className="cs-prob">
                <div className="cs-prob-art tzc-art">
                  <div className="cs-float tzc-split">
                    <span className="on">Bookings · Therapize</span>
                    <span>Notes, prep, follow-ups · elsewhere</span>
                  </div>
                </div>
                <div className="cs-prob-t">
                  <b>03 · Weak platform retention</b>
                  <span>With only bookings on Therapize, the platform was a lead source rather than where practitioners worked.</span>
                </div>
              </div>
            </div>
            <div className="cs-hmw">
              <p>How might we make Therapize the place practitioners run their practice, starting with session notes?</p>
              <ol>
                {GOALS.map((g, i) => (
                  <li key={g}>
                    <span>{i + 1}</span>
                    {g}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ---------- decisions ---------- */}
          <section id="solution" className="cs-sec" aria-labelledby="solution-h">
            <span className="cs-lab">Solution</span>
            <h2 id="solution-h">Four design decisions</h2>
            <p className="cs-lead">
              Each decision balanced speed, clinical needs and privacy. For each: what we explored, what shipped, and
              the trade-off.
            </p>
            <div className="tzc-decs">
              {DECISIONS.map((d) => (
                <article key={d.n} className="tzc-dec">
                  <div className="tzc-dec-t">
                    <span className="cs-cap">{d.n}</span>
                    <h3>{d.h}</h3>
                    <p>{d.p}</p>
                    <p className="gave">
                      <span>Trade-off</span>
                      {d.gave}
                    </p>
                  </div>
                  <div className="tzc-dec-v">
                    <figure className="tried">
                      <figcaption>Explored · {d.tried.l}</figcaption>
                      {d.tried.node}
                    </figure>
                    <figure className="chose">
                      <figcaption>Shipped · {d.chose.l}</figcaption>
                      {d.chose.node}
                    </figure>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ---------- final design ---------- */}
          <section id="final" className="cs-sec" aria-labelledby="final-h">
            <span className="cs-lab">Final design</span>
            <h2 id="final-h">The shipped note-taking flow</h2>
            <p className="cs-lead">
              When a session ends, the note opens with the previous session&rsquo;s plan already in place. Three
              structured prompts and an optional share field keep documentation focused and quick to complete.
            </p>
            <div className="cs-stage mint tall">
              <div className="cs-phone">
                <PhoneNote />
              </div>
              <Callouts calls={CALLS} />
            </div>
          </section>

          {/* ---------- impact ---------- */}
          <section id="results" className="cs-sec" aria-labelledby="results-h">
            <span className="cs-lab">Results</span>
            <h2 id="results-h">Platform growth</h2>
            <p className="cs-lead">From launch in February 2021 to July 2023.</p>
            <dl className="cs-stats tied">
              {IMPACT.map((m) => (
                <div key={m.l}>
                  <dd>{m.v}</dd>
                  <dt>{m.l}</dt>
                  <span>{m.p}</span>
                </div>
              ))}
            </dl>
          </section>

          {/* ---------- learnings ---------- */}
          <section className="cs-sec" aria-labelledby="learn-h">
            <span className="cs-lab">Learnings</span>
            <h2 id="learn-h">Key takeaways</h2>
            <div className="cs-three">
              {LEARN.map((l, i) => (
                <div key={l} className="cs-learn">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {l}
                </div>
              ))}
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
