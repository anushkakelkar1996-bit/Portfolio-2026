// @ts-nocheck
/* eslint-disable */
"use client";
// Converted once from the design canvas boards (CaseStart, CaseGuard,
// CaseDecisions, CaseLogic, CaseShipped) by dc2tsx.py, then edited by hand.
import { Fragment } from "react";
import { DCLogic, pc, sx, useDC } from "@/components/hcp-funding/dc";
import { Fit, Shrink } from "@/components/hcp-funding/Fit";
import { Ctx, Fin } from "@/components/hcp-funding/Fin";
import { Film } from "@/components/hcp-funding/Film";
import { ChecksFilm, FitsFilm, VersionsFilm } from "@/components/hcp-funding/Moments";
import { AskWhy, Permissions, SayDecide } from "@/components/hcp-funding/Visuals";

export function CaseStart() {
  return (<><div className="hf-hero"><div className="hf-hero-top"><span className="hf-chip"><span className="hf-chip-g"><svg width="13" height="13" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z"></path></svg></span>{"Housecall Pro · Business Financing · 2026"}</span><h1>{"AI you can trust with business financing"}</h1><p>{"Comparing Stripe, Pipe and Fundbox offers in dollars, with HCP AI to explain them. Live for every Pro on Payments."}</p></div><div className="hf-reel"><Film /></div></div><div className="hf-stats hf-tied"><div><b>{"−24%"}</b><span>{"Financing help tickets"}</span><i>{"Tagged tickets per 1,000 eligible Pros"}</i></div><div><b>{"+12%"}</b><span>{"Offers started with a partner"}</span><i>{"Applications partners confirmed back"}</i></div><div><b>{"−17%"}</b><span>{"Partner hand-offs abandoned"}</span><i>{"Clicked through, never applied, from partner data"}</i></div></div><section className="hf-sec" id="overview"><span className="hf-lab">{"Overview"}</span><h2>{"Pros couldn’t tell which financing offer cost less"}</h2><div className="hf-two"><div className="hf-prose"><p className="hf-big">{"Housecall Pro offers financing from Stripe Capital, Pipe and Fundbox. Each offer had its own page under Money, and each partner described its cost differently."}</p><p>{"The brief: show Pros what each offer costs and how they’d pay it back, inside Housecall Pro, before they apply on the partner’s site. Housecall Pro isn’t a lender, so we could explain and compare offers but not recommend one."}</p></div><figure className="hf-v1"><div className="hf-float hf-nav"><div className="hf-nh">{"Money"}</div><div className="hf-ni hf-sel">{"Stripe offer"}</div><div className="hf-ni">{"Pipe offer"}</div><div className="hf-ni">{"Fundbox offer"}</div></div><figcaption>{"Before: a separate nav item for each partner’s offer."}</figcaption></figure></div><dl className="hf-meta"><div><dt>{"Role"}</dt><dd>{"Product designer"}</dd></div><div><dt>{"Timeline"}</dt><dd>{"June – September 2026"}</dd></div><div><dt>{"Team"}</dt><dd>{"Me, 1 PM, 4 engineers, data science, legal"}</dd></div><div><dt>{"Partners"}</dt><dd>{"Stripe Capital, Pipe, Fundbox"}</dd></div></dl></section><section className="hf-sec" id="challenge"><span className="hf-lab">{"The challenge"}</span><h2>{"Each partner showed its cost in a different format"}</h2><div className="hf-three"><div className="hf-prob"><div className="hf-prob-art"><span className="hf-float hf-vchip">{"Stripe · "}<b>{"12% withhold rate"}</b></span><span className="hf-float hf-vchip" style={sx("margin-left: 28px")}>{"Pipe · "}<b>{"10% discount fee"}</b></span><span className="hf-float hf-vchip" style={sx("margin-left: 56px")}>{"Fundbox · "}<b>{"0.5% weekly fee rate"}</b></span></div><div className="hf-prob-t"><b>{"01 · Three pricing formats"}</b><span>{"A withhold rate, a discount fee and a weekly fee rate. None in dollars, so Pros had to do the math."}</span></div></div><div className="hf-prob"><div className="hf-prob-art"><div className="hf-float hf-bars"><div className="hf-r"><span>{"What it costs, how payback works"}</span><b>{"38%"}</b></div><div className="hf-track"><span className="hf-fill" style={sx("width: 38%; background: #3563b5")}></span></div><div className="hf-r"><span>{"Which of the three to pick"}</span><b>{"25%"}</b></div><div className="hf-track"><span className="hf-fill" style={sx("width: 25%; background: #3563b5")}></span></div><div className="hf-r"><span>{"Why no offer, or why this amount"}</span><b>{"17%"}</b></div><div className="hf-track"><span className="hf-fill" style={sx("width: 17%; background: #a9c0e8")}></span></div></div></div><div className="hf-prob-t"><b>{"02 · Support tickets"}</b><span>{"63% of financing tickets asked what an offer meant or which one to pick."}</span></div></div><div className="hf-prob"><div className="hf-prob-art"><div className="hf-float hf-bars"><div className="hf-r"><span>{"Eligible Pros who opened an offer page"}</span><b>{"11%"}</b></div><div className="hf-track"><span className="hf-fill" style={sx("width: 11%; background: #3563b5")}></span></div><div className="hf-r"><span>{"Of those, opened a second offer"}</span><b>{"18%"}</b></div><div className="hf-track"><span className="hf-fill" style={sx("width: 18%; background: #a9c0e8")}></span></div></div></div><div className="hf-prob-t"><b>{"03 · Offer page visits"}</b><span>{"11% of eligible Pros opened an offer page. 18% of those opened a second one."}</span></div></div></div><div className="hf-hmw"><p>{"How might we show Pros what each offer costs in dollars, before they apply with a partner?"}</p><ol><li><i>{"1"}</i>{"Show every offer’s total cost in dollars, side by side"}</li><li><i>{"2"}</i>{"Let HCP AI explain each offer, without recommending one"}</li><li><i>{"3"}</i>{"Show financing on jobs with large material costs"}</li></ol></div></section><section className="hf-sec"><span className="hf-lab">{"Before"}</span><h2>{"The old flow: a separate page for each partner"}</h2><figure className="hf-fig"><span className="hf-tag hf-live">{"Live prototype · click between the offers in the left nav"}</span><div className="hf-frm"><Fit w={1440} h={1000}><Fin variant="before" /></Fit></div></figure></section></>);
}

export function CaseGuard() {
  return (<><section className="hf-sec hf-first" id="why-ai"><span className="hf-lab">{"Why AI"}</span><h2>{"The table showed the cost. Pros still had questions about their own business."}</h2><p className="hf-lead">{"A comparison table fixed the math. But in support tickets and in testing, Pros kept asking questions that depended on their own numbers. A static page can’t answer those for every Pro, and support couldn’t answer them fast enough."}</p><AskWhy /></section><section className="hf-sec hf-sub"><h3>{"How HCP AI fits in"}</h3><p className="hf-lead">{"HCP AI sits on top of the table. It reads the Pro’s account and the partners’ offers and explains them. Every number on screen still comes from the partners."}</p><figure className="hf-fig hf-tint hf-mfilm"><FitsFilm /></figure></section><section className="hf-sec"><span className="hf-lab">{"AI boundaries"}</span><h2>{"What HCP AI is allowed to do"}</h2><p className="hf-lead">{"We agreed on these limits with legal before designing any screens. Every design and every prompt had to stay within them."}</p><Permissions /><div className="hf-cvs"><div className="hf-cvs-h"><p className="hf-q">{"We decided HCP AI would never recommend an offer."}</p><p className="hf-w">{"Which offer costs least is a fact from partner data, so HCP AI can say it. Which one to take depends on the Pro’s cash, their jobs and how they feel about debt. Picking for them counts as advice, and a wrong pick costs money that can’t be taken back."}</p></div><SayDecide /></div></section><section className="hf-sec hf-sub"><h3>{"Why we set these limits"}</h3><p className="hf-lead">{"Recommending an offer counts as advice, so HCP AI can explain and compare but never names a winner. Once a Pro signs, the money and the fee are real, so every step that commits money stays with the Pro on the partner’s site. And amounts, fees and approval belong to Stripe, Pipe and Fundbox: if the model wrote them, it could be wrong in ways that cost money."}</p></section></>);
}

class CaseDecisionsLogic extends DCLogic {
  constructor(p) { super(p); this.state = { i: 0, view: 'ex' }; }
  renderVals() {
    const s = this.state;
    const on = a => a ? '#fff' : 'transparent', sh = a => a ? '0 1px 3px rgba(0,0,0,.12)' : 'none';
    const SH = 560, SW = 1200;
    // crop: Fin coords; calls: [side, fx, fy, title, text]
    const V = {
      A_ex: { c: [276, 192, 768, 424], W: 776, calls: [['l', 290, 300, 'One card per offer', 'Each read on its own, side by side.'], ['l', 290, 382, 'Total cost under it', 'The amount leads each card.'], ['r', 1036, 509, 'Slow-week terms', 'Listed at the bottom of each card.']] },
      A_sh: { c: [296, 505, 994, 240], W: 1000, calls: [['t', 677, 511, 'Total cost in dollars', 'The biggest number in a row.'], ['b', 409, 704, 'Lowest cost, tagged', 'One stated rule for everyone.'], ['b', 1173, 729, 'Slow week column', 'Who takes less when sales drop.']] },
      V2_ex: { c: [288, 200, 1130, 230], W: 1000, calls: [['t', 360, 215, '“HCP AI recommends”', 'One pick, so Pros don’t have to compare.'], ['b', 624, 309, 'Confidence: High', 'How sure HCP AI is about the pick.'], ['b', 1242, 400, 'An amount slider', 'Move it and the pick updates.']] },
      V2_sh: { c: [288, 200, 1130, 200], W: 1000, calls: [['t', 560, 244, 'Names the trade-off', 'Lowest cost vs. flexible payments.'], ['b', 373, 392, 'Why this summary?', 'What it used and what it doesn’t know.'], ['b', 690, 331, 'The Pro’s own weeks', 'The one thing the table can’t say.']] },
      B_ex: { c: [288, 200, 1130, 500], W: 776, calls: [['l', 296, 330, 'A forecast first', 'Before any offer, on every visit.'], ['l', 296, 593, 'Three ways to free up cash', 'Suggested before any offer.'], ['r', 1412, 300, 'Built from payout history', 'The last 8 weeks of card payments.']] },
      B_sh: { c: [288, 200, 1130, 200], W: 1000, calls: [['t', 500, 244, 'Only when payroll is short', 'About 1 in 12 Pros a week.'], ['b', 382, 380, 'One click, undoable', 'Reminders before any loan.'], ['b', 1120, 318, 'Money already owed', 'Two invoices, 9 and 14 days late.']] },
      D_ex: { c: [280, 194, 683, 297], W: 683, calls: [['l', 296, 222, 'Upcoming jobs on the overview', 'Each one linked to the offers.'], ['r', 955, 330, 'Cash that week', 'Tight or covered, for each job.']] },
      D_sh: { c: [288, 418, 700, 227], W: 760, calls: [['l', 298, 476, 'Only when it fits', 'Over $2,000 in materials, paid on completion.'], ['b', 540, 627, 'Not for this job', 'Hides it here, with undo.'], ['r', 962, 517, 'Why am I seeing this?', 'The rule, in one sentence.']] },
      N_ex: { c: [1040, 0, 400, 400], W: 440, calls: [['r', 1395, 300, 'Fees in its own words', 'A quick estimate for each offer.'], ['l', 1056, 290, '“Your best bet”', 'A direct answer, like a chat.']] },
      N_sh: { c: [1040, 0, 400, 515], W: 430, calls: [['r', 1395, 430, 'Fees from partner data', 'Copied in, never written by the model.'], ['l', 1056, 335, 'Unsure, and says so', 'Payback flagged as an estimate.']] }
    };
    const D = [
      { k: 'A', tab: 'One table', h: 'A comparison table instead of three offer cards', story: [
        ['The bet', 'Side-by-side cards would let Pros see all three offers at once.'],
        ['What we tried', 'Three equal cards, each led by the amount, with total cost in small print.'],
        ['What we saw', '7 of 12 Pros picked the biggest amount, not the cheapest offer.', 'Moderated test, 12 Pros'],
        ['What we changed', 'A table. Total cost is the biggest number, and slow weeks get their own column.'],
        ['What we gave up', 'Cards felt friendlier and held more per partner. That detail moved one click deeper.']] },
      { k: 'V2', tab: 'No recommendation', h: 'HCP AI explains offers but never recommends one', story: [
        ['The bet', 'An AI recommendation would save Pros the work of comparing.'],
        ['What we tried', '“HCP AI recommends Fundbox,” with a confidence score and an amount slider.'],
        ['What we saw', 'Pros read “High confidence” as their odds of approval. Legal flagged the pick as advice.', 'Moderated test · Legal review'],
        ['What we changed', 'The summary names the trade-off. “Lowest cost” is one fixed rule, the same for everyone.'],
        ['What we gave up', 'Some Pros asked us to just tell them which to take. We kept HCP AI neutral.']] },
      { k: 'B', tab: 'Cash forecast', h: 'Show the cash forecast only when payroll looks short', story: [
        ['The bet', 'A cash forecast at the top would help Pros see if they needed financing at all.'],
        ['What we tried', 'A forecast and three ways to free up cash, on every visit.'],
        ['What we saw', 'Pros scrolled past it to reach offers, and with little history it was wrong for 30% of Pros.', 'Session recordings · Forecast back-test'],
        ['What we changed', 'The forecast speaks up only when payroll looks short, and suggests reminders before any loan.'],
        ['What we gave up', 'Most Pros never see it. Showing it less often kept it accurate.']] },
      { k: 'D', tab: 'Job card', h: 'Show financing on jobs with big material costs', story: [
        ['The bet', 'A better overview page would bring Pros to financing.'],
        ['What we tried', 'Upcoming jobs listed on the overview, each linked to offers.'],
        ['What we saw', 'Only 11% of eligible Pros ever opened the financing pages. Every Pro opens jobs.', 'Product analytics, 90 days'],
        ['What we changed', 'A small card on jobs with over $2,000 in materials, with “Why am I seeing this?” and “Not for this job.”'],
        ['What we gave up', 'Reach. It shows on few jobs, so it doesn’t feel like an ad.']] },
      { k: 'N', tab: 'Partner numbers', h: 'Numbers come from partners, not the model', story: [
        ['The bet', 'HCP AI could answer cost questions in its own words.'],
        ['What we tried', 'Free-text answers, where the model wrote the fees and payback times itself.'],
        ['What we saw', 'It rounded fees into ranges and once quoted a fee from an expired offer.', 'Internal eval set, pre-launch'],
        ['What we changed', 'Fees and amounts are copied from partner data into a table. The model only explains them.'],
        ['What we gave up', 'Answers feel less chatty. We kept exact numbers over a friendlier tone.']] }
    ];
    const d = { ...D[s.i], nn: String(s.i + 1).padStart(2, '0') };
    const story = d.story.map(([l, t, src], j) => ({ l, t, src: src || '', hasSrc: !!src, cls: (j === 1 && s.view === 'ex') || (j === 3 && s.view === 'sh') ? 'st on' : 'st' }));
    const key = d.k + '_' + s.view;
    const v = V[key];
    const [cx, cy, cw, ch] = v.c, sc = v.W / cw, wh = Math.round(ch * sc);
    const wl = Math.round((SW - v.W) / 2), wt = Math.round((SH - wh) / 2);
    const calls = v.calls.map(([side, fx, fy, h, t]) => {
      const dx = Math.round(wl + (fx - cx) * sc), dy = Math.round(wt + (fy - cy) * sc);
      if (side === 't' || side === 'b') {
        const top = side === 't', ty = top ? wt - 74 : wt + wh + 30;
        const ly0 = top ? ty + 52 : dy, ly1 = top ? dy : ty - 8;
        return { h, t,
          ts: `left: ${dx - 115}px; width: 230px; top: ${ty}px; text-align: center; align-items: center`,
          ls: `left: ${dx}px; top: ${Math.min(ly0, ly1)}px; height: ${Math.abs(ly1 - ly0)}px; width: 0; border-top: 0; border-left: 1.5px dashed #7f9bd0`,
          ds: `left: ${dx - 5}px; top: ${dy - 5}px` };
      }
      const tx = side === 'l' ? wl - 196 : wl + v.W + 40;
      const lx0 = side === 'l' ? tx + 162 : dx, lx1 = side === 'l' ? dx : tx - 6;
      return { h, t,
        ts: `left: ${tx}px; top: ${dy - 12}px; text-align: ${side === 'l' ? 'right' : 'left'}; align-items: ${side === 'l' ? 'flex-end' : 'flex-start'}`,
        ls: `left: ${Math.min(lx0, lx1)}px; top: ${dy}px; width: ${Math.abs(lx1 - lx0)}px`,
        ds: `left: ${dx - 5}px; top: ${dy - 5}px` };
    });
    const out = {
      d, calls, story,
      winStyle: `left: ${wl}px; top: ${wt}px; width: ${v.W}px; height: ${wh}px`,
      innerStyle: `width: 1440px; transform: translate(${-cx * sc}px, ${-cy * sc}px) scale(${sc}); transform-origin: top left`,
      tabs: D.map((x, i) => ({ label: x.tab, bg: on(s.i === i), sh: sh(s.i === i), pick: () => this.setState({ i, view: 'ex' }) })),
      exBg: on(s.view === 'ex'), exSh: sh(s.view === 'ex'), shBg: on(s.view === 'sh'), shSh: sh(s.view === 'sh'),
      toEx: () => this.setState({ view: 'ex' }), toSh: () => this.setState({ view: 'sh' })
    };
    ['A', 'V2', 'B', 'D', 'N'].forEach(k => { out['v_' + k + '_ex'] = d.k === k && s.view === 'ex'; out['v_' + k + '_sh'] = d.k === k && s.view === 'sh'; });
    return out;
  }
}
export function CaseDecisions() {
  const v = useDC(CaseDecisionsLogic, {});
  return (<><section className="hf-sec hf-first" id="decisions"><span className="hf-lab">{"Key decisions"}</span><h2>{"Five design decisions, and what we tried first"}</h2><p className="hf-lead">{"For each one, we built a first version, tested it with Pros, and changed it based on what we saw."}</p><div className="hf-row"><div className="hf-seg">{v.tabs.map((t: any, t_i: number) => <Fragment key={t_i}><button onClick={t.pick} style={sx(`background: ${t.bg}; box-shadow: ${t.sh}`)}>{t.label}</button></Fragment>)}</div><span className="hf-cap">{v.d.nn}{" of 05"}</span></div><div className="hf-dhead"><div><span className="hf-lab">{v.d.nn}{" · Key decision"}</span><h3>{v.d.h}</h3></div><div><div className="hf-seg"><button onClick={v.toEx} style={sx(`background: ${v.exBg}; box-shadow: ${v.exSh}`)}>{"What we tried"}</button><button onClick={v.toSh} style={sx(`background: ${v.shBg}; box-shadow: ${v.shSh}`)}>{"What shipped"}</button></div></div></div><div className="hf-stage hf-z"><Fit w={1200} h={560}><div className="hf-zwin" style={sx(v.winStyle)}><div style={sx(v.innerStyle)}>{v.v_A_ex ? <><Fin variant="A" /></> : null}{v.v_A_sh ? <><Fin variant="ship" /></> : null}{v.v_V2_ex ? <><Fin variant="v2" /></> : null}{v.v_V2_sh ? <><Fin variant="ship" /></> : null}{v.v_B_ex ? <><Fin variant="B" /></> : null}{v.v_B_sh ? <><Fin variant="ship" scenario="short" /></> : null}{v.v_D_ex ? <><Fin variant="D" /></> : null}{v.v_D_sh ? <><Fin variant="ship" start="job" /></> : null}{v.v_N_ex ? <><Fin variant="ship" ai="open" aistate="gen" ask="cost" /></> : null}{v.v_N_sh ? <><Fin variant="ship" ai="open" aistate="lowconf" ask="cost" /></> : null}</div></div>{v.calls.map((c: any, c_i: number) => <Fragment key={c_i}><div className="hf-cdash" style={sx(c.ls)}></div><div className="hf-cdot" style={sx(c.ds)}></div><div className="hf-ctxt" style={sx(c.ts)}><b>{c.h}</b><span>{c.t}</span></div></Fragment>)}</Fit></div><div className="hf-story">{v.story.map((x: any, x_i: number) => <Fragment key={x_i}><div className={pc("hf-", x.cls)}><span>{x.l}</span><p>{x.t}</p>{x.hasSrc ? <><i>{x.src}</i></> : null}</div></Fragment>)}</div></section></>);
}

export function CaseLogic() {
  return (<><section className="hf-sec hf-first" id="hcp-ai"><span className="hf-lab">{"HCP AI, version by version"}</span><h2>{"HCP AI went through three versions before we shipped it"}</h2><p className="hf-lead">{"We moved fast at the start. I prompted quick prototypes in Claude Code and had them in front of Pros the same week. The first one simply told Pros which offer to take. It took two more rounds to figure out how much HCP AI should decide, and where its numbers should come from."}</p><figure className="hf-fig hf-tint hf-mfilm"><VersionsFilm /></figure><div className="hf-shifts"><div className="hf-sh"><span>{"Who decides"}</span><p><s>{"HCP AI"}</s><i></i><b>{"The Pro"}</b></p></div><div className="hf-sh"><span>{"Where numbers come from"}</span><p><s>{"The model"}</s><i></i><b>{"Partner data"}</b></p></div><div className="hf-sh"><span>{"What it can do"}</span><p><s>{"Apply"}</s><i></i><b>{"Open the partner’s page"}</b></p></div></div></section><section className="hf-sec"><span className="hf-lab">{"How HCP AI decides"}</span><h2>{"HCP AI runs four checks before every answer"}</h2><p className="hf-lead">{"Before answering, HCP AI checks what the Pro is asking, their account role, and how current its data is. If a check fails, it gives a different answer."}</p><div className="hf-ins"><span className="hf-cap">{"What it reads"}</span><span className="hf-pill">{"Today’s partner offers"}</span><span className="hf-pill">{"8 weeks of card payments"}</span><span className="hf-pill">{"Jobs and invoices"}</span><span className="hf-pill">{"Account role"}</span></div><figure className="hf-fig hf-tint hf-mfilm hf-mwide"><ChecksFilm /></figure></section><section className="hf-sec hf-sub"><h3>{"Every prompt change is tested before release"}</h3><p className="hf-lead">{"Each check above is a rule in the prompt. Before launch, and after every prompt or model change, we ran HCP AI on a fixed set of real Pro questions: fees had to match the partners’, it could never pick or act, estimates had to be flagged, and legal signed off before anything shipped."}</p></section></>);
}

class CaseShippedLogic extends DCLogic {
  constructor(p) { super(p); this.state = { v: 'eligible', d: 'A' }; }
  renderVals() {
    const v = this.state.v;
    const L = [['eligible', 'Eligible'], ['short', 'Payroll short'], ['repaying', 'Repaying'], ['noteligible', 'Not eligible'], ['review', 'In review']];
    const C = { eligible: 'Eligible: three offers in one table, with an HCP AI summary.', short: 'Payroll looks short: overdue customer invoices show before any offer.', repaying: 'Repaying: payback progress at the top. New offers are hidden until it’s paid off.', noteligible: 'Not eligible: what partners check, and what this Pro is missing.', review: 'Under review: the application status and the next step.' };
    const tabs = L.map(([k, label]) => ({ label, bg: v === k ? '#fff' : 'transparent', sh: v === k ? '0 1px 3px rgba(0,0,0,.12)' : 'none', pick: () => this.setState({ v: k }) }));
    const d = this.state.d;
    const DL = [['A', 'A · Offer cards'], ['B', 'B · Cash briefing'], ['C', 'C · Money question'], ['D', 'D · Jobs first'], ['S', 'Shipped · Summary']];
    const DD = {
      A: ['Led with three offer cards. Each card led with the amount.', 'Direction A, tested with 12 Pros', 'What we saw.', '7 of 12 Pros picked the biggest amount, not the cheapest offer.'],
      B: ['Led with an HCP AI cash forecast, with the offers below it.', 'Direction B, session recordings', 'What we saw.', 'Pros scrolled past the forecast, and with little history it was wrong for 30% of Pros.'],
      C: ['Led with “What’s the money for?”, then offers ranked by best fit.', 'Direction C, legal review', 'What we saw.', '“Best fit” read as a recommendation. Legal flagged it as advice.'],
      D: ['Led with upcoming jobs that need materials before the customer pays.', 'Direction D, product analytics', 'What we saw.', 'It only helped Pros with materials jobs. We moved it to a card on the job page.'],
      S: ['A two-line HCP AI summary on top of the offers table.', 'Shipped, live', 'Why it shipped.', 'The table stays near the top, HCP AI gets two lines with its sources, one banner covers every situation, and a Pro who skips it still sees the full table.']
    };
    const dtabs = DL.map(([k, label]) => ({ label, bg: d === k ? '#fff' : 'transparent', sh: d === k ? '0 1px 3px rgba(0,0,0,.12)' : 'none', pick: () => this.setState({ d: k }) }));
    const out = { tabs, cap: C[v], dtabs, dcap: DD[d][0], dtag: DD[d][1], dlab: DD[d][2], dtxt: DD[d][3], dcol: d === 'S' ? '#3563b5' : '#141311',
      outcomes: [
        { n: '−41%', t: 'Tickets about cost or which to pick', s: 'The cost-and-fees subset of financing tickets, down 24% overall' },
        { n: '58%', t: 'Offer views from a job or Home', s: 'Offer views by entry point' },
        { n: '−17%', t: 'Partner hand-offs abandoned', s: 'Clicked through, never applied' },
        { n: '4%', t: 'Job components hidden by Pros', s: 'Hides per component shown' }
      ] };
    L.forEach(([k]) => out['is_' + k] = v === k);
    DL.forEach(([k]) => out['dv_' + k] = d === k);
    return out;
  }
}
export function CaseShipped() {
  const v = useDC(CaseShippedLogic, {});
  return (<><section className="hf-sec hf-first"><span className="hf-lab">{"How we got here"}</span><h2>{"How we chose the layout for the Business Financing page"}</h2><p className="hf-lead">{"Every direction used the same case: payroll on Dec 15 is $1,700 short, and the Pro has three offers. We tested each one with Pros and kept what worked."}</p><div className="hf-row"><div className="hf-seg">{v.dtabs.map((t: any, t_i: number) => <Fragment key={t_i}><button onClick={t.pick} style={sx(`background: ${t.bg}; box-shadow: ${t.sh}`)}>{t.label}</button></Fragment>)}</div><span className="hf-cap">{v.dcap}</span></div><figure className="hf-fig hf-tint"><span className="hf-tag hf-live">{v.dtag}{" · live prototype"}</span><div className="hf-frm"><Fit w={1440} h={1000}>{v.dv_A ? <><Fin variant="A" /></> : null}{v.dv_B ? <><Fin variant="B" /></> : null}{v.dv_C ? <><Fin variant="C" /></> : null}{v.dv_D ? <><Fin variant="D" /></> : null}{v.dv_S ? <><Fin variant="ship" scenario="short" /></> : null}</Fit></div></figure><p className="hf-dnote"><b style={sx(`color: ${v.dcol}`)}>{v.dlab}</b>{" "}{v.dtxt}</p></section><section className="hf-sec" id="final"><span className="hf-lab">{"Final design"}</span><h2>{"The new Business Financing page"}</h2><p className="hf-lead">{"Rolled out to 10% of eligible Pros for two weeks, then to everyone on Payments. The page changes with the Pro’s situation: eligible, short on payroll, repaying, not eligible or under review."}</p><div className="hf-row"><div className="hf-seg">{v.tabs.map((t: any, t_i: number) => <Fragment key={t_i}><button onClick={t.pick} style={sx(`background: ${t.bg}; box-shadow: ${t.sh}`)}>{t.label}</button></Fragment>)}</div><span className="hf-cap">{v.cap}</span></div><figure className="hf-fig hf-tint"><span className="hf-tag hf-live">{"Live prototype · try Ask HCP AI and View offer"}</span><div className="hf-frm"><Fit w={1440} h={1000}>{v.is_eligible ? <><Fin variant="ship" scenario="eligible" /></> : null}{v.is_short ? <><Fin variant="ship" scenario="short" /></> : null}{v.is_repaying ? <><Fin variant="ship" scenario="repaying" /></> : null}{v.is_noteligible ? <><Fin variant="ship" scenario="noteligible" /></> : null}{v.is_review ? <><Fin variant="ship" scenario="review" /></> : null}</Fit></div></figure></section><section className="hf-sec" id="impact"><span className="hf-lab">{"Impact"}</span><h2>{"Fewer support tickets and fewer abandoned applications"}</h2><div className="hf-stats hf-tied">{v.outcomes.map((o: any, o_i: number) => <Fragment key={o_i}><div><b>{o.n}</b><span>{o.t}</span><i>{o.s}</i></div></Fragment>)}</div><p className="hf-note">{"Eight weeks after full launch, against the eight weeks before. Abandonment comes from partners’ application data."}</p></section><section className="hf-sec"><span className="hf-lab">{"Reflections"}</span><h2>{"Lessons from shipping HCP AI"}</h2><div className="hf-learns"><div className="hf-learn"><div className="hf-lv"><div className="hf-lcard"><p className="hf-lwas">{"I recommend Fundbox. It’s the best fit for your business right now."}</p></div><i className="hf-larr" aria-hidden="true"></i><div className="hf-lcard"><p>{"Fundbox costs the least, "}<b>{"$900"}</b>{" in total."}</p></div></div><div className="hf-lt"><span>{"What didn’t work"}</span><p>{"Our first HCP AI recommended offers. When Pros saw it guess, they trusted it less."}</p></div></div><div className="hf-learn"><div className="hf-lv"><div className="hf-lcard"><div className="hf-lrow"><span>{"Fundbox"}</span><b>{"$900 total"}</b></div><div className="hf-lrow"><span>{"Stripe"}</span><b>{"$1,980 total"}</b></div><div className="hf-lrow"><span>{"Pipe"}</span><b>{"$2,200 total"}</b></div><div className="hf-lsrc">{"Used: today’s offers from Stripe, Pipe and Fundbox"}</div></div></div><div className="hf-lt"><span>{"What I learned"}</span><p>{"Pros didn’t need the AI to sound smart. They needed to check it. Showing the totals and where they came from did more for trust than anything HCP AI said."}</p></div></div><div className="hf-learn"><div className="hf-lv"><ol className="hf-lnext"><li><i>{"1"}</i>{"Carry the fee to the partner’s site"}</li><li><i>{"2"}</i>{"Bring the overview to mobile"}</li><li><i>{"3"}</i>{"Explain repayments in HCP AI"}</li></ol></div><div className="hf-lt"><span>{"What I’d do next"}</span><p>{"The page stops when the Pro leaves for the partner’s site. Next, I’d follow them through applying and paying back, so the $900 they saw here is the $900 they pay."}</p></div></div></div></section></>);
}
