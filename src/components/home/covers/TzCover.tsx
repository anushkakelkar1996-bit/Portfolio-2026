"use client";

import "@/components/gofundme/phone.css";
import { PhoneStage, useStory } from "./Story";

// Therapize: a mental health marketplace for South Asians, in its brand green. The cover plays
// the core loop: say what you need, get matched by language and culture,
// book an intro call. [REPLACE: swap in real screens once the case is ready;
// therapist names here are placeholders.]

// Beats: 0-2 say what you need, 3-5 matches, 6-7 book a time, 8-9 booked.

const NEEDS = ["Anxiety", "Family", "Work stress", "Relationships", "Grief"];
const LANGS = ["English", "Hindi", "Tamil", "Urdu", "Bengali"];
const PEOPLE = [
  { i: "AR", name: "Ananya R.", meta: "Hindi, English · Family, anxiety", next: "Tue 6:00 pm", tone: "#8fbfa4" },
  { i: "KM", name: "Kabir M.", meta: "Hindi, Urdu · Family, work", next: "Wed 7:30 pm", tone: "#a3b37f" },
  { i: "SQ", name: "Sana Q.", meta: "Urdu, English · Family", next: "Thu 5:00 pm", tone: "#9fb9cf" },
];
const TIMES = ["Tue 6:00 pm", "Tue 7:00 pm", "Wed 6:30 pm"];

export function TzCover({ bg }: { bg: string }) {
  const [ref, beat] = useStory(10, 1100, 4);
  const screen = beat < 3 ? "need" : beat < 6 ? "match" : beat < 8 ? "book" : "done";

  return (
    <PhoneStage bg={bg} stageRef={ref}>
      <div className="gp tz" aria-hidden="true">
        <div className="gp-sc">
          <div className="gp-isl" />
          <div className="gp-sb">
            <span>9:41</span>
            <span>•••</span>
          </div>
          <div className="tz-hd">
            <span className="tz-mark" />
            therapize
          </div>

          <div className={`tz-pane${screen === "need" ? " in" : ""}`}>
            <b className="tz-h">What would help right now?</b>
            <div className="tz-chips">
              {NEEDS.map((n) => (
                <span key={n} className={`tz-chip${beat >= 1 && n === "Family" ? " on" : ""}`}>
                  {n}
                </span>
              ))}
            </div>
            <span className="tz-k">Languages you&rsquo;d like to speak in</span>
            <div className="tz-chips">
              {LANGS.map((l) => (
                <span key={l} className={`tz-chip${l === "English" || (beat >= 2 && l === "Hindi") ? " on" : ""}`}>
                  {l}
                </span>
              ))}
            </div>
            <span className={`tz-cta${beat === 2 ? " press" : ""}`}>Find my matches</span>
          </div>

          <div className={`tz-pane${screen === "match" ? " in" : ""}`}>
            <b className="tz-h">3 therapists who get it</b>
            <span className="tz-k">Family · Hindi, English</span>
            {PEOPLE.map((p, n) => (
              <div
                key={p.i}
                className={`tz-card${n === 0 && beat === 5 ? " press" : ""}`}
                style={{ "--d": `${n * 90}ms` } as React.CSSProperties}
              >
                <span className="tz-av" style={{ background: p.tone }}>
                  {p.i}
                </span>
                <span className="tz-who">
                  <b>{p.name}</b>
                  <small>{p.meta}</small>
                  <small className="tz-next">Next: {p.next}</small>
                </span>
              </div>
            ))}
          </div>

          <div className={`tz-pane${screen === "book" ? " in" : ""}`}>
            <div className="tz-card big">
              <span className="tz-av" style={{ background: PEOPLE[0].tone }}>
                {PEOPLE[0].i}
              </span>
              <span className="tz-who">
                <b>{PEOPLE[0].name}</b>
                <small>{PEOPLE[0].meta}</small>
              </span>
            </div>
            <span className="tz-k">Pick a time for an intro call</span>
            <div className="tz-times">
              {TIMES.map((t, n) => (
                <span key={t} className={`tz-chip${n === 0 ? " on" : ""}`}>
                  {t}
                </span>
              ))}
            </div>
            <span className={`tz-cta${beat === 7 ? " press" : ""}`}>Book intro call</span>
          </div>

          <div className={`tz-pane done${screen === "done" ? " in" : ""}`}>
            <span className="tz-check">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 10.5l3.2 3.2L15 7" />
              </svg>
            </span>
            <b className="tz-h">You&rsquo;re booked</b>
            <span className="tz-k">Tue 6:00 pm with Ananya R.</span>
            <span className="tz-k soft">She&rsquo;ll call you in Hindi or English, whichever feels easier.</span>
          </div>
        </div>
      </div>
    </PhoneStage>
  );
}
