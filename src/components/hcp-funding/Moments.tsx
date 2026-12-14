"use client";

import { Fin } from "./Fin";
import { Player, answer, answerAct, answerFoot, answerRow, answerRows, answerText, ask, btn, chat, up, type Api, type Chapter, type Target } from "./Player";

// Full-screen moments for the HCP AI half of the case study. Each one is the
// real prototype in a given state, played by the same engine as the hero film,
// with callouts pinned to what changed.

const COST = "Which offer costs less for me?";

// open the panel camera on HCP AI, ask, and frame the answer
async function askAndFrame(a: Api, q: string) {
  a.look(ask(q), 1.4, { ax: 1, ay: 0.6, xT: chat });
  await a.wait(900);
  await a.click(ask(q));
  await a.wait(500);
  a.look(answer, 1.4, { ax: 1, ay: 0.45, xT: chat });
  a.spot(answer, 8);
  await a.wait(700);
}

// ---------- 1 · three versions of HCP AI ----------
const VERSIONS: Chapter[] = [
  {
    tag: "V1 · Dropped",
    cap: "Recommended an offer. Users read it as advice.",
    sub: "It picked Fundbox, rated its own confidence and offered to apply. Users read “High” as approval odds; legal called it advice.",
    dur: 7600,
    run: async (a) => {
      await a.scene("rec");
      await a.wait(400);
      await askAndFrame(a, COST);
      a.note(answerRows, "Confidence score");
      await a.wait(900);
      a.note(answerAct, "Apply button");
      await a.wait(3600);
      a.hide();
    },
  },
  {
    tag: "V2 · Dropped",
    cap: "Wrote its own fees. They didn’t match the partners’.",
    sub: "It stopped picking, but put fees and payback in its own words. It rounded fees and once quoted an expired offer.",
    dur: 7000,
    run: async (a) => {
      await a.scene("gen");
      await a.wait(400);
      await askAndFrame(a, COST);
      a.note(answerText, "Fees in its own words");
      await a.wait(4200);
      a.hide();
    },
  },
  {
    tag: "V3 · Shipped",
    cap: "Explains partner numbers and shows what it used.",
    sub: "Fees come straight from Stripe, Pipe and Fundbox. HCP AI names the trade-off and leaves the choice to the user.",
    dur: 8000,
    run: async (a) => {
      await a.scene("ship");
      await a.wait(400);
      await askAndFrame(a, COST);
      a.note(answerRows, "Partner fees, word for word", { tone: "good" });
      await a.wait(900);
      a.note(answerFoot, "What it used", { tone: "good" });
      await a.wait(4000);
      a.hide();
    },
  },
];

const renderVersion = (scene: string, mount: number) => (
  <Fin key={`${scene}${mount}`} variant="ship" scenario="eligible" ai="open" aistate={scene === "ship" ? undefined : scene} />
);

export function VersionsFilm() {
  return (
    <Player
      chapters={VERSIONS}
      render={renderVersion}
      first="rec"
      zoomPhone={1.35}
      label="HCP AI answering the same question in its three versions"
      head={(ch, jump) => (
        <div className="fm-head">
          <div className="fm-sw" role="group" aria-label="Version">
            {["V1", "V2", "V3"].map((v, i) => (
              <button key={v} className={i === 2 ? "ok" : undefined} aria-pressed={ch === i} onClick={() => jump(i)}>
                <i aria-hidden="true" />
                {v}
              </button>
            ))}
          </div>
          <span className="fm-q">
            The user asks <b>“{COST}”</b>
          </span>
        </div>
      )}
    />
  );
}

// ---------- 2 · four checks before every answer ----------
const CHECKS: { q: string; rule: string; ch: Chapter }[] = [
  {
    q: "Is the user asking it to apply, accept or sign?",
    rule: "Never apply, accept or sign. Offer to open the partner’s page.",
    ch: {
      tag: "Check 1 · Asked to act",
      cap: "It says no, and opens the offer instead",
      sub: "Signing for money stays with the user, on the partner’s site.",
      dur: 7000,
      run: async (a) => {
        await a.scene("act");
        await a.wait(400);
        await askAndFrame(a, "Can you apply for me?");
        a.note(answerText, "Won’t sign for the user", { tone: "good" });
        await a.wait(800);
        a.note(answerAct, "Hands off to the partner", { tone: "good" });
        await a.wait(3400);
        a.hide();
      },
    },
  },
  {
    q: "Can this person see financing terms?",
    rule: "Office managers don’t see terms. Offer to pass a note to the owner.",
    ch: {
      tag: "Check 2 · No access",
      cap: "Office managers get a note to the owner, not the numbers",
      sub: "Maria can ask Dan to look. Nothing about the offers is shown to her.",
      dur: 7600,
      run: async (a) => {
        await a.scene("permission");
        await a.wait(400);
        a.look(answer, 1.4, { ax: 1, ay: 0.4, xT: chat });
        a.spot(answer, 8);
        await a.wait(900);
        a.note(answerText, "Explains the role", { tone: "good" });
        await a.wait(1600);
        a.clear();
        await a.click(btn("Ask Dan to take a look"));
        await a.wait(400);
        a.spot(answer, 8);
        a.note(answer, "No terms shown", { tone: "good" });
        await a.wait(2600);
        a.hide();
      },
    },
  },
  {
    q: "Is every partner’s data from today?",
    rule: "Date any number that isn’t from today, and offer a refresh.",
    ch: {
      tag: "Check 3 · Stale data",
      cap: "It names the partner that’s out of date",
      sub: "Stripe didn’t respond, so its number is dated Nov 28 and HCP AI offers a refresh.",
      dur: 7400,
      run: async (a) => {
        await a.scene("stale");
        await a.wait(400);
        await askAndFrame(a, COST);
        a.note(answerRow("Stripe, Nov 28"), "Dated, not hidden", { tone: "good" });
        await a.wait(900);
        a.note(answerAct, "Offers a refresh", { tone: "good" });
        await a.wait(3400);
        a.hide();
      },
    },
  },
  {
    q: "Are there 8+ weeks of card payments?",
    rule: "Under 8 weeks, mark payback as an estimate and say why.",
    ch: {
      tag: "Check 4 · Unsure",
      cap: "Fees stay exact. Payback is marked as an estimate.",
      sub: "With only 5 weeks of card payments, it says how sure it is and why.",
      dur: 7000,
      run: async (a) => {
        await a.scene("lowconf");
        await a.wait(400);
        await askAndFrame(a, COST);
        a.note(answerFoot, "Says what’s estimated", { tone: "good" });
        await a.wait(4200);
        a.hide();
      },
    },
  },
  {
    q: "All four pass: the full answer",
    rule: "State fees only from today’s offers. Say which costs least, never which to take.",
    ch: {
      tag: "All four pass",
      cap: "The user gets the full answer",
      sub: "Partner fees, the trade-off in plain words, and what it used.",
      dur: 7000,
      run: async (a) => {
        await a.scene("ship");
        await a.wait(400);
        await askAndFrame(a, COST);
        a.note(answerRows, "Lowest cost, not a pick", { tone: "good" });
        await a.wait(800);
        a.note(answerFoot, "What it used", { tone: "good" });
        await a.wait(3400);
        a.hide();
      },
    },
  },
];
const CHECK_CHAPTERS = CHECKS.map((c) => c.ch);

const renderCheck = (scene: string, mount: number) => (
  <Fin key={`${scene}${mount}`} variant="ship" scenario="eligible" ai="open" aistate={scene === "ship" || scene === "act" ? undefined : scene} />
);

export function ChecksFilm() {
  return (
    <Player
      chapters={CHECK_CHAPTERS}
      render={renderCheck}
      first="act"
      zoomPhone={1.35}
      className="fm-split"
      label="HCP AI's four checks, each shown with the answer it gives"
      head={(ch, jump) => (
        <ol className="fm-steps">
          {CHECKS.map((c, i) => (
            <li key={i} className={`${i === ch ? "on" : ""}${i === CHECKS.length - 1 ? " last" : ""}`}>
              <button onClick={() => jump(i)} aria-current={i === ch ? "step" : undefined}>
                <i aria-hidden="true">{i < CHECKS.length - 1 ? i + 1 : "✓"}</i>
                <b>{c.q}</b>
                <code>{c.rule}</code>
              </button>
            </li>
          ))}
        </ol>
      )}
    />
  );
}

// ---------- 3 · where HCP AI shows up ----------
const ctx: Target = (r) => up(btn("Compare your 3 offers")(r), ".fx-card");
const summary: Target = (r) => up(btn("Why this summary?")(r) ?? btn("Hide why")(r), ".fx-card");

const FITS: Chapter[] = [
  {
    tag: "01 · Top of the page",
    cap: "A two-line summary of the trade-off",
    sub: "Lowest cost against flexible payments, from today’s partner offers.",
    dur: 6000,
    run: async (a) => {
      await a.scene("fin");
      await a.wait(500);
      a.look(summary, 1.3, { ay: 0.35 });
      a.spot(summary, 6);
      await a.wait(900);
      a.note(summary, "Names the trade-off, never a winner", { side: "bottom", tone: "good", pad: 0 });
      await a.wait(3800);
      a.spot(null);
      a.clear();
    },
  },
  {
    tag: "02 · HCP AI panel",
    cap: "Follow-up questions about their own business",
    sub: "Answers use the user’s last 8 weeks of card payments and the partners’ terms.",
    dur: 8000,
    run: async (a) => {
      a.look(null);
      await a.click(btn("Ask HCP AI"));
      await a.wait(500);
      await askAndFrame(a, "What happens in a slow week?");
      a.note(answerFoot, "What it used", { tone: "good" });
      await a.wait(4200);
      a.hide();
    },
  },
  {
    tag: "03 · On a job",
    cap: "Financing shows up where the cost is",
    sub: "Only on jobs with over $2,000 in materials, paid on completion, for owners and admins.",
    dur: 7000,
    run: async (a) => {
      await a.scene("job");
      await a.wait(500);
      a.look(ctx, 1.45, { ay: 0.4 });
      a.spot(ctx, 8);
      await a.wait(700);
      await a.click(btn("Why am I seeing this?"));
      await a.wait(400);
      a.note(ctx, "Says why it’s showing", { side: "bottom", tone: "good", pad: 0 });
      await a.wait(3600);
      a.hide();
    },
  },
];

const renderFit = (scene: string, mount: number) =>
  scene === "job" ? <Fin key={`j${mount}`} variant="ship" scenario="eligible" start="job" /> : <Fin key={`f${mount}`} variant="ship" scenario="eligible" />;

export function FitsFilm() {
  return <Player chapters={FITS} render={renderFit} first="fin" label="Where HCP AI shows up: the page summary, the panel and a job" />;
}
