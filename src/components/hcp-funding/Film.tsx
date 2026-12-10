"use client";

import { Fin } from "./Fin";
import { Player, all, answer, ask, btn, chat, nav, span, txt, up, type Chapter, type Root, type Target } from "./Player";

// The hero film: the real Business Financing prototype, start to finish.

const CHAPTERS: Chapter[] = [
  {
    cap: "Before: Pros couldn't tell which offer to take",
    sub: "Each offer had its own page and pricing. 63% of financing tickets asked what one meant or which to pick.",
    dur: 8600,
    run: async (a) => {
      await a.scene("before");
      await a.wait(900);
      await a.click(nav("Stripe offer"));
      a.lookAt(24, 36, 1.2);
      a.spot(price, 10);
      await a.wait(1500);
      await a.click(nav("Pipe offer"));
      a.spot(price, 10);
      await a.wait(1500);
      await a.click(nav("Fundbox offer"));
      a.spot(price, 10);
      await a.wait(1700);
      a.spot(null);
      a.look(null);
      await a.wait(600);
    },
  },
  {
    cap: "Financing shows up on the job that needs it",
    sub: "$8,400 in materials before the customer pays. All three offers cover it.",
    dur: 8200,
    run: async (a) => {
      await a.scene("ship");
      await a.wait(500);
      a.look(ctx, 1.55, { ay: 0.4 });
      a.spot(ctx, 8);
      await a.wait(1600);
      await a.click(btn("Why am I seeing this?"));
      await a.wait(400);
      a.spot(ctx, 8);
      await a.wait(2000);
      await a.click(btn("Compare your 3 offers"));
      a.spot(null);
      a.look(null);
      await a.wait(900);
    },
  },
  {
    cap: "Every offer side by side, in dollars",
    sub: "Total cost, how you pay back and how long, on one page.",
    dur: 7400,
    run: async (a) => {
      await a.wait(600);
      a.look(table, 1.38);
      await a.wait(900);
      a.spot(col(2), 6);
      await a.wait(2200);
      a.spot(cheap, 4);
      await a.move(cheap, { dx: 0.9 });
      await a.wait(2000);
      a.spot(null);
      await a.wait(400);
    },
  },
  {
    cap: "And what a slow week means for each",
    sub: "Pipe pays less when sales dip. Fundbox takes the same amount every week.",
    dur: 5600,
    run: async (a) => {
      a.look(table, 1.6, { ax: 0.85 });
      await a.wait(800);
      a.spot(col(5), 6);
      await a.move(col(5), { dy: 0.6 });
      await a.wait(3400);
      a.spot(null);
      a.look(null);
      await a.wait(600);
    },
  },
  {
    cap: "HCP AI shows what its summary used",
    sub: "Pros check the numbers instead of taking the AI's word for it.",
    dur: 6800,
    run: async (a) => {
      a.look(summary, 1.22, { ay: 0.3 });
      await a.wait(700);
      await a.click(btn("Why this summary?"));
      await a.wait(500);
      a.look(summary, 1.22, { ay: 0.5 });
      a.spot(summary, 6);
      await a.wait(3200);
      a.spot(null);
      await a.click(btn("Hide why"));
      a.look(null);
      await a.wait(700);
    },
  },
  {
    cap: "HCP AI answers what Pros used to file tickets about",
    sub: "Totals and sources in plain words. It won't pick an offer or apply for you.",
    dur: 11800,
    run: async (a) => {
      await a.click(btn("Ask HCP AI"));
      await a.wait(700);
      a.look(ask("Which offer costs less for me?"), 1.4, { ax: 1, ay: 0.6, xT: chat });
      await a.wait(500);
      await a.click(ask("Which offer costs less for me?"));
      await a.wait(1300);
      a.look(answer, 1.4, { ax: 1, ay: 0.5, xT: chat });
      a.spot(answer, 8);
      await a.wait(3200);
      a.spot(null);
      await a.click(ask("Can you apply for me?"));
      await a.wait(1200);
      a.look(answer, 1.4, { ax: 1, ay: 0.5, xT: chat });
      a.spot(answer, 8);
      await a.wait(3000);
      a.spot(null);
    },
  },
  {
    cap: "Before the hand-off, Pros see what gets shared",
    sub: "No surprises on the partner's site. Abandoned hand-offs fell 38%.",
    dur: 9800,
    run: async (a) => {
      await a.click(btn("Open Fundbox offer"));
      a.look(null);
      await a.wait(1500);
      await a.click(btn("Continue to Fundbox"));
      await a.wait(600);
      a.look(modal, 1.6);
      a.spot(modal, 0);
      await a.wait(3400);
      await a.click(btn("Share and continue"));
      a.spot(null);
      a.look(null);
      await a.wait(1600);
      a.hide();
    },
  },
  {
    cap: "Fewer tickets, fewer Pros dropping off",
    sub: "2.4× more eligible Pros viewed an offer. 31% more started one with a partner.",
    dur: 6400,
    run: async (a) => {
      a.card(true);
      await a.wait(6400);
    },
  },
];

// ---------- targets, all found inside the prototype ----------
const price: Target = (r) => all(r, ".fx-main .fx-card")[0];
const ctx: Target = (r) => up(btn("Compare your 3 offers")(r), ".fx-card");
const summary: Target = (r) => up(btn("Why this summary?")(r) ?? btn("Hide why")(r), ".fx-card");
const table: Target = (r) => up(all(r, "button").filter((e) => txt(e) === "View offer")[0], ".fx-tbl");
const rows = (r: Root) => [...(table(r)?.querySelectorAll<HTMLElement>(":scope > .fx-tr") ?? [])];
// a column, measured from the header cell down to the last row
const col = (i: number): Target => (r) => {
  const rr = rows(r);
  if (!rr.length) return null;
  return span(rr[0].children[i] as HTMLElement, rr[rr.length - 1].children[i] as HTMLElement);
};
const cheap: Target = (r) => {
  const rr = rows(r);
  return rr.length ? (rr[rr.length - 1].children[2] as HTMLElement) : null;
};
const modal: Target = (r) => up(btn("Share and continue")(r), "[role='dialog'],.fx-modal,.fx-card");

const render = (scene: string, mount: number) =>
  scene === "before" ? <Fin key={`b${mount}`} variant="before" /> : <Fin key={`s${mount}`} variant="ship" scenario="eligible" start="job" />;

export function Film() {
  return (
    <Player
      chapters={CHAPTERS}
      render={render}
      first="before"
      label="A walkthrough of the Business Financing redesign"
      endCard={
        <>
          <span className="fm-k">
            <i />
            Live for every Pro on Payments
          </span>
          <b className="fm-big">−46%</b>
          <p>Financing help tickets per 1,000 eligible Pros, eight weeks after launch against the eight before.</p>
        </>
      }
    />
  );
}
