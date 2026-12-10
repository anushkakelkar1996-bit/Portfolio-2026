import type { Metadata } from "next";
import Link from "next/link";
import { AutoVideo } from "@/components/AutoVideo";
import { SectionTabs } from "@/components/home/SectionTabs";
import { Sidebar } from "@/components/home/Sidebar";
import "../../home.css";
import "./case.css";
import "../case-type.css";
import { Phone } from "@/components/gofundme/Phone";

export const metadata: Metadata = {
  title: "GoFundMe: monthly donations",
  description: "Redesigning GoFundMe's monthly donations for donors and the organizers they support.",
  openGraph: { title: "GoFundMe: monthly donations", description: "Redesigning GoFundMe's monthly donations for donors and the organizers they support.", images: ["/opengraph-image"] },
};

// GoFundMe case study, inside the homepage shell. Every fact comes from the
// GoFundMe case study deck in Figma. Layout follows direction F on the canvas.

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "research", label: "Research" },
  { id: "donors", label: "Donors" },
  { id: "organizers", label: "Organizers" },
  { id: "impact", label: "Impact" },
];

const M = "/work/gofundme";

const STATS = [
  { v: "18%", l: "increase in retention" },
  { v: "60%", l: "more Monthly toggle clicks" },
  { v: "−20%", l: "monthly gifts via messages" },
  { v: "8M+", l: "users reached" },
];

const IMPACT = [
  { v: "60%", l: "more Monthly toggle clicks", p: "Problem 01 · intent without action" },
  { v: "−20%", l: "monthly gifts via messages", p: "Problem 02 · giving through messages" },
  { v: "18%", l: "increase in retention", p: "Across monthly donations" },
  { v: "8M+", l: "users reached", p: "Shipped to all donors and organizers" },
];

const GOALS = [
  "Increase daily and monthly active users of the monthly donations feature",
  "Understand what stops organizers from promoting it, and reduce monthly donations done through messages",
  "Educate more users to donate monthly, and increase organizers’ confidence",
];

// Each quote carries the theme it pointed to, so the research reads as findings.
const VOICES = [
  {
    who: "Donors",
    tone: "sand",
    quotes: [
      {
        q: "How does this monthly giving thing work? It asks me if I want to donate $300 one time or monthly, and I can’t afford to spend so much monthly!",
        theme: "Monthly felt like a big commitment",
      },
      {
        q: "I was curious about this feature, had so many questions, but didn’t find any answers on the page.",
        theme: "Questions with nowhere to go",
      },
    ],
  },
  {
    who: "Organizers",
    tone: "mint",
    quotes: [
      {
        q: "I am uncomfortable asking users to donate through the feature because it’s confusing to separate one time donations & monthly ones on my dashboard.",
        theme: "Hard to tell gifts apart",
      },
      {
        q: "What if next month, I don’t need monthly donations? I don’t want to just take their money.",
        theme: "No way to switch it off",
      },
    ],
  },
];

const NOTES = [
  {
    q: "Instead of focusing on single screens, can you think through the entire checkout flow for a user as they toggle between one time and monthly?",
    did: "I designed the whole toggle, not one screen",
  },
  {
    q: "The current solutions for CO’s aren’t addressing their pain points. Can you re-design what that experience looks like for them?",
    did: "So I redesigned the organizer experience too",
  },
];

const ASKS = [
  { q: "“What does giving monthly mean?”", side: "l", top: 200 },
  { q: "“Can I cancel anytime?”", side: "l", top: 390 },
  { q: "“Will this actually help the organizer?”", side: "r", top: 240 },
  { q: "“Why should I give monthly?”", side: "r", top: 430 },
] as const;

const FLOW = ["Toggle to Monthly", "See a more personalized monthly impact", "Toggle back to Give once, get reminded why monthly matters"];

const CRITIQUE = [
  "Don’t over-promise what monthly giving will do for a fundraiser",
  "Show a gentle callout on Give once, below the suggested amounts",
  "Frame monthly like paying over time, which people already understand",
];

type Call = { side: "l" | "r"; top: number; hand: string; text: string };

const DONOR_CALLS: Call[] = [
  { side: "r", top: 222, hand: "Only for some amounts", text: "The monthly prompt shows up for specific donation amounts" },
  { side: "l", top: 372, hand: "Educates, gently", text: "A short card on Give once explains monthly giving" },
  { side: "r", top: 400, hand: "FAQs without friction", text: "Answers sit behind Explore Giving Monthly" },
];

const CO_CALLS: Call[] = [
  { side: "l", top: 306, hand: "Connected", text: "Recurring donations tied to fundraiser settings" },
  { side: "r", top: 280, hand: "Easy to switch off", text: "Toggles instead of radio buttons" },
  { side: "r", top: 483, hand: "Who gives monthly", text: "Labels that mark monthly donors" },
];

const LEARN = [
  "Working with my PM and engineering partner from day 0 was critical.",
  "Being able to pivot fast as the information changes.",
  "Not being tied to any one design vision, and exploring options.",
];

// [file, width, height, px cropped off the top, px off the bottom]. The third
// recording includes Figma's prototype bar, so it is trimmed away.
const PROTOS: [number, number, number, number, number][] = [
  [1, 470, 724, 0, 0],
  [2, 470, 708, 0, 0],
  [3, 470, 792, 56, 14],
];

const R2 = [
  ["r2-callouts", "Callouts", "A short card on Give once, tried in three tones", "Three callout cards explaining monthly giving"],
  ["r2-faq", "FAQ sheet", "Answers in a sheet, without leaving checkout", "A sheet of frequently asked questions about monthly giving"],
  ["r2-impact", "Impact tiles", "What a monthly gift could cover for the family", "Checkout with tiles showing what a monthly donation would support"],
  ["r2-prompt", "A last prompt", "A check before switching back to one-time", "Two prompts asking if the donor wants to give $25 monthly instead"],
] as const;

const CO_ITER_NOTES = [
  "Checkboxes, all on by default",
  "Checkboxes, off until chosen",
  "Toggles, grouped in cards",
  "Toggles with icons and plain labels",
];

const UPD_ITERS = [
  {
    label: "Iteration 1",
    note: "A blank box. Organizers had to start from nothing.",
    node: (
      <div className="cs-mini sm">
        <b>Post an update</b>
        <div className="draft empty">Write something your supporters will want to read…</div>
        <span className="hrow">
          <span className="fine">Add photos</span>
          <span className="btn">Post</span>
        </span>
      </div>
    ),
  },
  {
    label: "Iteration 2",
    note: "Templates. Faster, but every update read the same.",
    node: (
      <div className="cs-mini sm">
        <b>Pick a template</b>
        <span className="tones">
          <span className="on">Thank you</span>
          <span>Milestone</span>
          <span>Progress</span>
        </span>
        <div className="draft">Hi [Name], thank you for your [amount]. Thanks to you, we [milestone]…</div>
        <span className="hrow end">
          <span className="btn">Use template</span>
        </span>
      </div>
    ),
  },
  {
    label: "Iteration 3",
    note: "Automatic updates. Took away the organizer’s voice and control.",
    node: (
      <div className="cs-mini sm">
        <b>Automatic updates</b>
        <span className="hrow">
          <span>Message my monthly supporters for me</span>
          <span className="sw on">
            <span />
          </span>
        </span>
        <span className="fine">GoFundMe writes and sends an update every month.</span>
        <div className="draft">Last sent: &ldquo;Thanks for your support this month!&rdquo;</div>
      </div>
    ),
  },
];

const DRAFT =
  "Hi Jordan, thank you for giving every month. Because of supporters like you, the Moore family’s kitchen rebuild started this week. We’ll share photos soon. Your steady support means they can plan ahead.";

export default function GoFundMeCase() {
  return (
    <div className="home">
      <div className="shell">
        <Sidebar tone="gofundme" />

        <main id="content" tabIndex={-1} className="main cs">
          <SectionTabs
            tabs={TABS}
            lead={
              <Link href="/#gofundme" className="cs-back">
                <span aria-hidden="true">←</span> Work
              </Link>
            }
          />

          {/* ---------- hero ---------- */}
          <section className="cs-hero">
            <div className="cs-hero-top">
              <span className="cs-chip">
                <span className="cs-chip-g" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/work/gofundme/sun.png" alt="" width={22} height={22} />
                </span>
                GoFundMe · Recurring donations · 2024
              </span>
              <h1>Making monthly giving make sense</h1>
              <p>Redesigning monthly donations for donors and the organizers they support. Shipped to 8M+ users.</p>
            </div>
            <div className="cs-hero-film">
              <AutoVideo src={`${M}/reel.mp4`} aria-label="The shipped checkout: choosing an amount, then switching from Give once to Monthly." />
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

          {/* ---------- overview ---------- */}
          <section id="overview" className="cs-sec" aria-labelledby="overview-h">
            <span className="cs-lab">Overview</span>
            <h2 id="overview-h">Monthly giving was already there. Fewer than 12% used it.</h2>
            <div className="cs-two">
              <div className="cs-prose">
                <p className="big">
                  GoFundMe is the world&rsquo;s biggest fundraising platform, with 100M+ users. Donors could already toggle
                  between one-time and monthly giving at checkout, but fewer than 12% did.
                </p>
                <p>
                  The brief: get more people giving monthly by making its value clear, without pulling attention from
                  one-time gifts or adding friction to checkout.
                </p>
              </div>
              <figure className="cs-v1">
                <span className="cs-cap">Where V1 left off</span>
                <div className="cs-float">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${M}/v1-toggle.png`} alt="The V1 Give once and Monthly toggle at checkout" />
                </div>
                <figcaption>A toggle between Give once and Monthly at checkout, with nothing explaining what monthly meant.</figcaption>
              </figure>
            </div>
            <dl className="cs-meta">
              <div>
                <dt>Role</dt>
                <dd>Product designer</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>June – September 2024</dd>
              </div>
              <div>
                <dt>Team</dt>
                <dd>Me, 1 PM, 1 software developer</dd>
              </div>
              <div>
                <dt>Responsibilities</dt>
                <dd>User research, product strategy, interaction design, visual design, handoff</dd>
              </div>
            </dl>
          </section>

          {/* ---------- challenge ---------- */}
          <section id="challenge" className="cs-sec" aria-labelledby="challenge-h">
            <span className="cs-lab">The challenge</span>
            <h2 id="challenge-h">People wanted to give monthly. The product made it hard.</h2>
            <div className="cs-three">
              <div className="cs-prob">
                <div className="cs-prob-art">
                  <div className="cs-float cs-bars">
                    <span className="row">
                      Donation intent<b>~45%</b>
                    </span>
                    <span className="track">
                      <span className="fill a" />
                    </span>
                    <span className="row">
                      Used monthly donations<b>&lt;12%</b>
                    </span>
                    <span className="track">
                      <span className="fill b" />
                    </span>
                  </div>
                </div>
                <div className="cs-prob-t">
                  <b>01 · Intent without action</b>
                  <span>Despite ~45% donation intent, fewer than 12% used the monthly feature.</span>
                </div>
              </div>
              <div className="cs-prob">
                <div className="cs-prob-art cs-msgs">
                  <div className="cs-float in">
                    <span style={{ width: "80%" }} />
                    <span style={{ width: "55%" }} />
                  </div>
                  <div className="cs-float out">
                    <span style={{ width: "85%" }} />
                    <span style={{ width: "50%" }} />
                  </div>
                  <div className="cs-float out gift">$25 again ♥</div>
                </div>
                <div className="cs-prob-t">
                  <b>02 · Giving through messages</b>
                  <span>30% of donors already gave more than once, by messaging the organizer.</span>
                </div>
              </div>
              <div className="cs-prob">
                <div className="cs-prob-art">
                  <div className="cs-float cs-funnel">
                    <span className="cap">Create funnel</span>
                    <div className="cols">
                      <span className="a" />
                      <span className="b" />
                    </div>
                    <span className="row">
                      <span>Started</span>
                      <span>
                        Published · <b>29.3%</b>
                      </span>
                    </span>
                  </div>
                </div>
                <div className="cs-prob-t">
                  <b>03 · Organizers stalled</b>
                  <span>
                    Only 29.3% of started fundraisers got published, a critical KPI. Their #1 concern: not getting
                    consistent support.
                  </span>
                </div>
              </div>
            </div>
            <div className="cs-hmw">
              <p>How might we call attention to recurring monthly donations, and make it easier and more exciting to give monthly?</p>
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

          {/* ---------- research ---------- */}
          <section id="research" className="cs-sec" aria-labelledby="research-h">
            <span className="cs-lab">Research</span>
            <h2 id="research-h">Listening to both sides of the donation</h2>
            <p className="cs-lead">
              With my PM, I went through Mixpanel, existing qualitative data, competitor analysis and past surveys, and
              turned it into a research plan. Users were confused about the purpose of monthly donations.
            </p>
            <div className="cs-three">
              {[
                ["20", "User interviews", "How people feel about the idea, and how they use the feature."],
                ["40", "Lyssna surveys", "Their pain points, and why they weren’t using the feature."],
                ["70%", "of organizers", "interviewed before had expressed interest in monthly giving."],
              ].map(([n, t, d]) => (
                <div key={t} className="cs-count">
                  <b>{n}</b>
                  <span className="t">{t}</span>
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <div className="cs-voices">
              {VOICES.map((v) => (
                <div key={v.who} className={`cs-voice ${v.tone}`}>
                  <span className="cs-cap">{v.who} said</span>
                  {v.quotes.map(({ q, theme }) => (
                    <figure key={q}>
                      <blockquote>{q}</blockquote>
                      <figcaption>{theme}</figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </section>

          {/* ---------- ideation ---------- */}
          <section className="cs-sec" aria-labelledby="ideation-h">
            <span className="cs-lab">Ideation</span>
            <h2 id="ideation-h">Round 1: sketching every way monthly could show up</h2>
            <p className="cs-lead">We ran a jam session and wrote a PRD, then I looked at how other products handle similar moments.</p>
            <div className="cs-chips">
              <span>Business metrics</span>
              <span>User needs</span>
              <span>Technical constraints</span>
            </div>
            <div className="cs-twin">
              <Fig wide src="sketches.webp" tag="Round 1 · Low-fi: educate, empower, make it reasonable" alt="Low-fidelity sketches of the checkout, an FAQ sheet, impact tiles and a final prompt" />
              <Fig src="competitors-clean.webp" tag="Patterns · DoorDash, Kickstarter, Hinge" alt="Reference screens from DoorDash, Kickstarter and Hinge" />
              <div className="cs-panel cs-q">
                <span className="cs-cap">The question I sketched against</span>
                <p>How can we educate users about this feature, empower them, and make it reasonable for them to donate monthly?</p>
              </div>
            </div>
          </section>

          {/* ---------- feedback ---------- */}
          <section className="cs-sec" aria-labelledby="feedback-h">
            <span className="cs-lab">Feedback</span>
            <h2 id="feedback-h">Two notes that changed the project</h2>
            <p className="cs-lead">I shared low-to-mid fidelity mockups with my PM, eng lead and another designer.</p>
            <div className="cs-twin">
              {NOTES.map((n) => (
                <div key={n.did} className="cs-note">
                  <p>&ldquo;{n.q}&rdquo;</p>
                  <span>
                    <i aria-hidden="true">→</i>
                    {n.did}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- donors ---------- */}
          <section id="donors" className="cs-sec" aria-labelledby="donors-h">
            <span className="cs-lab">Donors · Problem 01</span>
            <h2 id="donors-h">Answers at the moment of choice</h2>
            <p className="cs-lead">
              About 45% of donors had intent to give, yet under 12% used monthly. The checkout asked them to commit
              without telling them what monthly meant.
            </p>
            <div className="cs-stage">
              <span className="cs-tag">Before</span>
              <div className="cs-phone">
                <Phone screen="before" />
              </div>
              {ASKS.map((a) => (
                <span key={a.q} className={`cs-ask ${a.side}`} style={{ top: a.top }}>
                  {a.q}
                </span>
              ))}
            </div>
            <div className="cs-panel cs-flow row">
              <span className="cs-cap">Every iteration designed the whole toggle</span>
              <div>
                {FLOW.map((f, i) => (
                  <div key={f} className="cs-float">
                    <span>{i + 1}</span>
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <Iterations
              shots
              tag="Round 2 · Explored"
              items={R2.map(([src, label, note, alt]) => ({
                label,
                note,
                node: (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`${M}/${src}.webp`} alt={alt} loading="lazy" decoding="async" />
                ),
              }))}
            />
            <div className="cs-protos">
              <span className="cs-cap">Round 2 · Prototypes</span>
              <div>
                {PROTOS.map(([n, w, h, top, bottom]) => (
                  <div key={n} className="cs-proto">
                    <div className="cs-proto-crop" style={{ aspectRatio: `${w} / ${h - top - bottom}` }}>
                      <AutoVideo
                        src={`${M}/proto-${n}.mp4`}
                        width={w}
                        height={h}
                        style={{ marginTop: `${(-top / w) * 100}%` }}
                        aria-label={`Checkout prototype ${n}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="cs-crit">
              <p>&ldquo;We want to motivate users to give monthly, but not overwhelm them.&rdquo;</p>
              <ul>
                {CRITIQUE.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <span className="cs-lab cs-sub">Round 3 · Shipped</span>
            <div className="cs-stage mint tall">
              <div className="cs-phone">
                <Phone screen="checkout" />
              </div>
              <Callouts calls={DONOR_CALLS} />
            </div>
            <figure className="cs-reel">
              <span className="cs-tag">The full checkout prototype</span>
              <AutoVideo src={`${M}/checkout-full.mp4`} width={804} height={714} aria-label="The full checkout prototype" />
            </figure>
          </section>

          {/* ---------- organizers ---------- */}
          <section id="organizers" className="cs-sec" aria-labelledby="organizers-h">
            <span className="cs-lab">Organizers · Problems 02 + 03</span>
            <h2 id="organizers-h">Control first, so they&rsquo;ll ask for monthly support</h2>
            <p className="cs-lead">
              30% of donors were already giving again by messaging organizers directly. Organizers wanted steady
              support, but they wouldn&rsquo;t promote a feature they couldn&rsquo;t switch off, couldn&rsquo;t track
              and found hard to manage.
            </p>
            <Iterations
              shots
              tag="Edit fundraiser settings · 4 rounds"
              items={[1, 2, 3, 4].map((n) => ({
                label: `Iteration ${n}`,
                node: (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`${M}/co-iter-${n}.webp`} alt={`Edit fundraiser settings, iteration ${n}`} loading="lazy" decoding="async" />
                ),
                note: CO_ITER_NOTES[n - 1],
              }))}
            />
            <span className="cs-lab cs-sub">Shipped</span>
            <div className="cs-stage tall">
              <div className="cs-phone">
                <Phone screen="organizer" />
              </div>
              <Callouts calls={CO_CALLS} />
            </div>
            <figure className="cs-fig mint cs-desk">
              <span className="cs-tag">The donations dashboard on desktop</span>
              <div className="cs-float">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${M}/co-desktop-clean.webp`} alt="The donations dashboard on desktop, with donors, thank-you actions and filters" loading="lazy" decoding="async" />
              </div>
            </figure>

            <div className="cs-more">
              <span className="cs-lab">Updates for monthly supporters</span>
              <h3>Keeping in touch, once giving left the messages</h3>
              <p className="cs-lead">
                Donors who gave again had done it inside message threads. Moving monthly gifts out of those threads took
                away the conversation that kept supporters close, and writing updates was the step organizers put off.
              </p>
              <p className="cs-lead">
                Three rounds got us from a blank box to a draft in the organizer&rsquo;s own words. The dashboard nudges
                when monthly supporters haven&rsquo;t heard back since their last gift, and nothing sends until the
                organizer reviews it.
              </p>
              <Iterations tag="How do organizers keep monthly supporters close? · 3 rounds" items={UPD_ITERS} />
              <span className="cs-lab cs-sub">Shipped</span>
              <div className="cs-upd">
                <figure>
                  <div className="cs-float cs-mini">
                    <b>Updates</b>
                    <p className="soft">Last update, 9 days ago: &ldquo;We&rsquo;ve hired a contractor and work starts next week.&rdquo;</p>
                    <div className="nudge">
                      <span className="ai">✦</span>
                      <span>Your 4 monthly supporters haven&rsquo;t heard from you since their last gift.</span>
                      <span className="btn">Draft an update</span>
                    </div>
                  </div>
                  <figcaption>The nudge</figcaption>
                </figure>
                <figure>
                  <div className="cs-float cs-mini">
                    <span className="hrow">
                      <b>Update for your monthly supporters</b>
                      <span className="tones">
                        <span className="on">Warm</span>
                        <span>Brief</span>
                        <span>Detailed</span>
                      </span>
                    </span>
                    <div className="draft">
                      <span className="ai sm">✦ Draft from your last update. Edit anything.</span>
                      {DRAFT}
                    </div>
                    <span className="hrow">
                      <span className="fine">Nothing sends until you review it.</span>
                      <span className="btn">Review</span>
                    </span>
                  </div>
                  <figcaption>The draft, in their words</figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* ---------- impact ---------- */}
          <section id="impact" className="cs-sec" aria-labelledby="impact-h">
            <span className="cs-lab">Impact</span>
            <h2 id="impact-h">What changed after launch</h2>
            <p className="cs-lead">The redesign shipped to 8M+ users. Each result traces back to a problem we started with.</p>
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
            <h2 id="learn-h">What I&rsquo;d carry forward</h2>
            <div className="cs-three">
              {LEARN.map((l, i) => (
                <div key={l} className="cs-learn">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {l}
                </div>
              ))}
            </div>
          </section>

          <Link href="/work/therapize" className="cs-next">
            <span className="cs-cap">Next case study</span>
            <span className="cs-next-t">
              Therapize <span className="arr" aria-hidden="true">→</span>
            </span>
          </Link>
        </main>
      </div>
    </div>
  );
}

function Iterations({
  tag,
  items,
  shots,
}: {
  tag: string;
  items: { label: string; node: React.ReactNode; note: string }[];
  shots?: boolean;
}) {
  return (
    <figure className={`cs-fig cs-iters${shots ? " shots" : ""}`}>
      <span className="cs-tag">{tag}</span>
      <div className="cs-iter-row" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map((it) => (
          <div key={it.label} className="cs-iter">
            <span className="cs-iter-l">{it.label}</span>
            <div className="cs-iter-s">{it.node}</div>
            <span className="cs-iter-n">{it.note}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

function Fig({ src, tag, alt, wide, mint }: { src: string; tag: string; alt: string; wide?: boolean; mint?: boolean }) {
  return (
    <figure className={`cs-fig${wide ? " wide" : ""}${mint ? " mint" : ""}`}>
      <span className="cs-tag">{tag}</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${M}/${src}`} alt={alt} loading="lazy" decoding="async" />
    </figure>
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
