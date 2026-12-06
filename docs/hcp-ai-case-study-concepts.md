# Housecall Pro × AI: three concept case studies

Self-initiated practice concepts, not shipped work. Label them as concepts on the portfolio.
Last updated: 2026-12-05.

## Shared setup (made up)

**Housecall Capital** is a revenue-based advance ($20k–$150k) that Housecall Pro offers home-service businesses. It is repaid automatically as 12% of every card payment processed through Housecall Pro Payments, until the advance plus a flat fee is paid back. This mirrors how Stripe Capital, Square Loans and Shopify Capital work.

**Primary user across both:** an owner-operator of a 3–10 person shop (HVAC, plumbing, electrical) who checks the app on their phone between jobs.

**How the two connect:** Case study 1 answers repayment questions after they come up. Case study 2 shows the owner the same money picture up front, so fewer questions come up. Insights from support (top ticket topics) feed the dashboard, for example the deposit breakdown.

**Industry grounding (2026):**
- Mercury Agent Controls (Nov 2026): see every agent connected to your account, what it can do, and its activity log.
- Mercury Command (Jun 2026) and Mercury Books (Sep 2026): the AI confirms before acting; a person approves every ledger change.
- Stripe Treasury for agents: the owner chooses read vs. act access and when moving money needs approval.
- Brex Review and Audit agents: the AI handles routine cases and surfaces exceptions.
- Intuit Payments Agent: predicts late payers and sends reminders automatically.
- Housecall Pro Feb 2026: Klarna installments, payroll, AI features.

**Pattern reference:** https://aiuxplayground.com (Trust, Agents, Commerce categories)
**Case study structure reference:** https://www.dianneworku.com/verification-summation

---

## Case study 1: Repayment support

**Working title:** *As good as our best specialist, instantly: AI repayment support for Housecall Capital*

### Problem area

**Today:** Housecall Pro's Capital Support team (about 12 specialists) handles every repayment question by hand:
1. Read the ticket and work out what is really being asked.
2. Pull payouts, the ledger, the contract and jobs.
3. Reconcile it in a spreadsheet.
4. Write an explanation.
5. Escalate disputes and hardship requests to Capital Ops.

Common questions: "Why is my deposit short?", "When will I be paid off?", "Why didn't my check count?", "Can I pause repayment?", "I think you withheld twice."

**What's breaking:**
- Repayment tickets grew about 3× with Capital; the team did not.
- Median resolution time is about 26 hours.
- About 70% of tickets turn out to be "working as intended": explanation problems, not errors.
- Quality depends on who picks up the ticket. The best specialists carry a reconciliation playbook in their heads.
- Hardship requests wait in the same queue as routine questions.

### Problem statement

> Owners with a Capital advance can't see how repayment affects their money, so a short deposit turns into a support ticket and a day of waiting. How might we give every owner an instant, trustworthy answer about their repayment, without losing the judgment our specialists bring to the hard cases?

- **Hero line:** Make every repayment question answerable in seconds, and every answer provable.
- **Insight line:** Make every owner's experience as good as talking to our best specialist, instantly.

### Solution: the Capital Assistant (one agent)

One agent inside Housecall Pro that answers repayment questions. Behind the scenes it uses tools, not separate agents:
1. **Understand:** work out the question and how much is at stake.
2. **Reconcile:** pull payouts, ledger, contract and jobs; do the math with deterministic tools, never the language model.
3. **Answer:** write a plain-language explanation that cites a source for every number.
4. **Verify:** check every number against the source records; block the reply if anything doesn't match.
5. **Hand off:** package evidence and a summary for a specialist when a person is needed.

**Routing by stakes:**

| Route | Examples | Who decides |
|---|---|---|
| Explain | Short deposit, payoff date, checks not counting | The agent answers, with proof |
| Investigate | Possible double withholding, missing payout | The agent gathers evidence; a specialist confirms |
| Hardship / terms / dispute | Pause, renegotiate, dispute the debt | People only; the agent never negotiates or promises |

**The specialists' new role:** from answering tickets to supervising the agent. The best specialists' playbook becomes the agent's procedures, and their overrides improve the agent.

**Rollout:** shadow mode (the agent drafts, sends nothing, and is compared with specialists) → copilot (specialists approve every reply) → autonomy for explain-tier topics, one topic at a time, once each hits its accuracy bar.

**Evaluation:** a test set of 6 months of resolved tickets, with specialists' answers as ground truth. Every change runs against it before shipping.

### Three surfaces

1. **Owner: the verified answer**
   - Every number links to its record (Citations, Source Browser).
   - A shield means every number matched account records.
   - Short answer first, breakdown on tap (Progressive Disclosure).
   - When a check fails, it says so plainly and hands off (Failure Disclosure, Human Handoff).
   - Follow-up chips, including "Talk to a person," which is always honored.
2. **Specialist: the review queue**
   - Flagged and escalated cases, each with the agent's draft, the evidence and a trace of every step (Tool Use, Progress Steps).
   - Approve, edit or override, with a one-tap reason for overrides (Human in the Loop, Smart Diff).
   - A handoff summary, so owners never repeat themselves.
3. **Team lead: the agent quality dashboard**
   - Resolution with no repeat contact within 7 days, by topic (not deflection).
   - Escalation reasons, override rate by topic, a weekly sample review.
   - A trace of any conversation (Audit Trail, Responsibility Attribution).
   - Autonomy drops automatically for a topic when quality slips (Escalation Thresholds).

### Key decisions
1. **The model never does the math.** Deterministic reconciliation; the model only writes; every number cites a source.
2. **Verification blocks the reply.** Mismatched numbers never reach owners, and failures are disclosed plainly.
3. **Route by stakes, not confidence.** Hardship always goes to a person, however confident the agent is.
4. **Earn autonomy in stages.** Shadow → copilot → autonomy by topic, with automatic demotion.

### AI nuances to show
- AI isn't deterministic → verification checks and plain failure disclosure.
- Wrong answers and false alarms → specialists approve or override; owners see "under review," never an alarming guess.
- Compliance → locked wording ("advance," not "loan"; no "APR," "you qualify," or "we'll waive"); never contradict the contract or disclosures; every answer is logged with its sources.
- Conflict of interest → no upselling another advance or instant payouts during support.
- In-between states → pending batches and payouts in transit are named honestly.
- Metric trap → measure resolution without a repeat contact, not deflection.

### Cut from v1
Agents changing repayment, proactive outreach, a self-serve procedure editor for ops, voice.

### Target outcomes (label as targets)
- Explain-tier resolution time: from about 26 hours to minutes.
- Untraceable numbers in answers: about 0.
- Hardship response time: −60%.
- About 70% of tickets resolved without a specialist and without a repeat contact.

### Structure (about 14 sections)
Hero → Overview → How the team worked → The insight (70% working as intended) → Users → How the agent works → Decision 1–4 → Designing the specialist's new job → Final design → Outcomes → Reflections

---

## Case study 2: The overview dashboard with AI controls

**Working title:** *Your money, handled with permission: an AI-powered overview for Housecall Pro*

### Problem area

The owner's home screen today is a list of jobs and charts of past revenue. It is a rear-view mirror. Money questions are spread across Payments, Invoices, Capital and Payroll, so owners find problems too late:
- Invoices go 30–60 days unpaid because chasing customers is awkward and nobody does it.
- A Capital advance makes deposits smaller, and nobody explains why.
- Payroll comes up short with no warning.
- Owners want help, but are wary of letting software act on their money or talk to their customers.

### Problem statement

> Owners find out about money problems after they happen: an invoice that went stale, a short deposit, a tight payroll week. How might we give owners one place that shows where their money stands, surfaces what needs attention, and lets them hand off follow-up work with confidence that they stay in control?

- **Hero line:** See your money clearly. Hand off the follow-ups. Stay in control.

### Solution: an overview with one AI assistant, governed by owner controls

**1. Money at a glance (exact numbers, no AI)**
Collected this week, deposits landing (with dates), unpaid invoices, Capital repayment so far. Each deposit breaks down as collected → repayment → fees → deposited. The AI never generates these numbers, which builds trust in everything else.

**2. Needs your attention (the AI feed)**
3–5 ranked cards, each showing what it noticed → why → one action:
- "4 invoices ($6,240) are likely to go past 30 days. These customers usually pay after a second reminder." → **Send reminders**
- "Payroll on the 15th looks about $2.1k tight. Three unpaid invoices would cover it." → **Chase these 3**
- "Deposits are 18% lower this week: repayment plus slower sales, not an error." → **See breakdown**
- "Three strong weeks in a row. You're on track to pay off Capital in late March." → **See repayment**
- On a quiet week: "Nothing needs you." Empty states are a feature.

**3. Invoice follow-up (the AI acting)**
- The AI drafts reminders in the owner's voice, timed to each customer's payment history, and can offer a payment link or installments.
- It works within the owner's permissions: draft only, send with approval, or send automatically under a limit.

**4. Capital (the AI explaining financing)**
- Repayment progress and an estimated payoff window, shown as a range.
- Ask: "How does repayment work?", "When will I be paid off?", "Can I afford a second van?" The AI answers with the owner's own numbers and cites them.
- Financing information only. A new advance is never offered while the forecast shows a cash crunch.

**5. Assistant controls (inspired by Mercury Agent Controls)**
- One page that shows what the assistant can do, per action:

| Action | Default | Owner can change to |
|---|---|---|
| Explain deposits and repayment | On | Off |
| Draft invoice reminders | On | Off |
| Send reminders | Asks first | Automatic under $X / off |
| Offer customer installments in reminders | Off | Asks first |
| Make extra Capital payments | Always asks | (Cannot be automatic) |
| Change repayment terms | Never | (People only) |

- An activity log of everything the assistant drafted, sent or suggested, and what the owner approved.
- Undo where possible, for example recalling a reminder within a few minutes (Time-Delayed Execution).
- Role access: owner sees everything; office manager sees invoices, Capital optional; techs never see Capital (Granular Consent).

**6. Cash outlook**
A 30-day forecast band including repayment withholding, payroll and big bills. Tight weeks are highlighted.

### Key decisions
1. **Exact numbers and AI suggestions are visually separate.** The strip at the top is always exact; the AI only appears in the feed and the assistant, clearly labeled.
2. **Permissions are set per action, not with one on/off switch.** Owners turn on automatic sending for low-risk actions only; anything that moves money always asks.
3. **Every card shows its reasoning.** What it noticed, why, and the owner's own data behind it ("your last 3 Januaries").
4. **Restraint over engagement.** Max 3–5 cards; "Nothing needs you" is a real, frequent state; no financing offers during a cash crunch.

### AI nuances to show
- Forecasting uncertainty → ranges, not single dates; honest about wrong calls.
- How much the AI can do on its own → Suggest / Confirm / Execute set per action, Reversibility Marking, Time-Delayed Execution.
- Talking to the owner's customers → reminders in the owner's voice, tone controls, never sent to a customer who already paid (check payment status first).
- Conflict of interest → Housecall Pro is the lender and earns from payments; disclose processing-cost tradeoffs; rules for when financing can appear.
- Incomplete data → cash and checks are invisible; say "we can't see X" instead of guessing.
- Compliance → information vs. advice wording; financing copy can't contradict official disclosures.
- Trust over time → the activity log and controls page make the assistant inspectable.

### Patterns (aiuxplayground.com)
Per-Action Autonomy, Suggest / Confirm / Execute, Granular Consent, Activity Log, Audit Trail, Agent Payment Approval, Time-Delayed Execution, Reversibility Marking, Citations, Confidence Indicators, Failure Disclosure, Progressive Disclosure, Feedback Loops.

### Cut from v1
AI moving money on its own, proactively offering new advances, the full payroll agent, voice, desktop power-user views.

### Target outcomes (label as targets)
- Days to get paid on invoices: −5 (comparable to Intuit's claim).
- Owners with an advance who miss payroll or overdraw: −40%.
- "Why is my deposit short?" tickets: −50% (links to case study 1).
- Owners who turn on automatic reminders after 30 days: 25%+ (a trust signal).
- Guardrails: reminders sent to customers who had already paid ≈ 0; how often cards are dismissed as "not useful"; financing offers shown during a cash crunch = 0.

### Structure (about 13 sections)
Hero → Overview → The problem (a rear-view mirror) → Users (owner, office manager) → Insight (owners want help but fear losing control) → Design challenge → Decision 1–4 → The controls page → Final design (overview, follow-up flow, Capital, controls) → Outcomes → Reflections

---

## Case study 3: Funding in one place, at the right moment

**Working title:** *The right money at the right moment: one place to see and compare business funding in Housecall Pro*

**Setup note:** unlike concepts 1 and 2, this one uses HCP's real partner setup as its starting point, as described in HCP's help center: Stripe Capital (flat fee, repaid through HCP Payments), Fundbox (revolving line of credit, weekly repayments), Pipe (select Pros only, repaid as a % of revenue). Offers live under Business Financing in the left nav. All amounts and screens are made up.

### Problem area
- **Discovery.** Offers sit behind a left-nav item. A Pro only sees them if they go looking, and Pros don't go looking for financing. They hit a moment where money is the blocker.
- **Comparison.** Each partner explains its terms differently: a flat fee taken from card payments, weekly line-of-credit payments, a percentage of revenue. Answering "which costs me less?" takes math nobody does on a job site.
- **Timing.** The need shows up in the middle of the work (a big estimate that needs materials up front, a payroll week, a slow January), not on a financing page.
- **The trap.** The moment a Pro needs money most is often the riskiest moment to borrow.

### Problem statement
Pros make money decisions in the middle of running jobs, but financing lives in its own corner of Housecall Pro, in partner-specific terms nobody can compare. So Pros either miss options that would help or take the first one they see.

**HMW:** help Pros see and understand their funding options at the moment a money decision is being made, without pushing debt they don't need?

### What leading fintechs do (2026) and what we borrow
| Player | What they do | What we borrow |
|---|---|---|
| Square Loans, Toast Capital | Invitation only: offers are built from processing data and show up in the dashboard with no application | Show only real, prequalified offers with real amounts |
| Shopify Capital Flex (Nov 2025), Shopify Credit | A limit that keeps changing with store performance, instead of one-off offers | A single "available to you" number across all partners |
| Stripe Capital embedded components | Promo tiles and offer components placed inside platform screens; Stripe reports 30% higher conversion than email alone (self-reported) | Offers placed at moments in the workflow, not only in a nav item |
| QuickBooks in Claude/ChatGPT (2026) | AI shows your own loan and credit-line offers, the factors that affect eligibility, and benchmarks against top businesses | An agent that explains offers and what would unlock more |
| Shopify Sidekick in Balance | The AI assistant answers questions about your Capital account | Plain-language follow-up questions |
| Nav, Lendio | Marketplaces: Nav lists 70+ options with filters (credit, revenue, time in business, speed); Lendio uses one application for 75+ lenders | Side-by-side comparison in shared terms |
| ServiceTitan | Built-in homeowner financing at the job; it reports financed tickets have a 64% higher median (self-reported) | Homeowner financing as a non-debt option for the Pro |
| Shopify monthly-cost loans (early access) | Total cost goes down the faster you repay | Explain clearly that with a flat fee, paying early saves nothing |
| Square | Loans are sized under 20% of expected annual sales | Responsible sizing: never suggest more than the Pro can repay |

**The gap:** single-lender platforms (Square, Shopify, Toast) show only their own offer. Marketplaces (Nav, Lendio) compare offers but sit outside the Pro's daily work. Housecall Pro is in a position to do both: compare several partners inside the workflow.

### Solution: Funding, plus moments, plus one agent
1. **Funding overview page** (replaces the nav-only Business Financing tab)
   - Header: "Up to $42,000 available from 2 partners," updated as the business changes.
   - Offer cards translated into four shared answers: you get / you pay back in total / how it's repaid / what happens in a slow month.
   - Sorted by lowest total cost by default, with a visible "how we rank offers" note (neutrality, since HCP earns a share from partners).
   - A compare view for 2–3 offers side by side.
   - "What affects your offers": the factors behind each offer and what would unlock more (borrowed from QuickBooks).
   - Ways to bring money in without borrowing, always above the offers: chase unpaid invoices, collect deposits, turn on homeowner financing.
   - Empty state: no offers yet, so show what builds eligibility, not a dead end.
2. **Funding at the moment of need** (choose 2 for the portfolio)
   - *Growth moment, the estimate:* "This job needs about $6k in materials before you're paid. 2 ways to cover it." Financing is shown with confidence.
   - *Pressure moment, payroll on Home:* "Payroll is about $2,100 short." Ways to bring money in come first; financing comes after, with its full cost.
   - *Planning ahead, the slow season:* "Last January revenue dropped 30%." The Pro lines up options while there's no urgency.
3. **One agent** (the same @Money as concept 2) that matches and explains
   - The Pro states a need ("about $15k for a van by March"). The agent matches it to real offers and explains the trade-offs in plain language.
   - It answers follow-ups: paying early, slow months, how repayment affects deposits.
   - It hands off clearly when the application continues with the partner.

### Key decisions
1. **Growth vs. pressure moments.** The same need gets a different response depending on risk. In pressure moments, ways to bring money in always come before debt.
2. **Plain terms over partner terms.** Every offer is described the same way, in total dollars, alongside the partner's own disclosure (not replacing it).
3. **Rank by cost to the Pro, not revenue to HCP,** and show the ranking rule.
4. **Information, not advice.** The agent never says "take this one." It lays out trade-offs and asks what matters most to the Pro (speed, cost, payment flexibility).

### AI nuances to show
- Numbers come from partner offer data, never from the model; the AI only writes the explanation around them.
- No promised approvals: each offer says "prequalified" or "check eligibility, no credit impact."
- Fair lending: offers are targeted and ranked only by business data; an audit point.
- Suggested amounts stay within what the business can repay (a Square-style cap).
- Uncertainty: payoff dates are shown as ranges, because repayment follows sales.
- Clear handoff when the Pro leaves HCP for the partner's application.

### Patterns (aiuxplayground.com)
Citations, Failure Disclosure, Suggest/Confirm/Execute, Granular Consent, Comparison Tables, Escalation.

### Cut from v1
The partner application flow itself, repayment management (concept 1), a full homeowner-financing flow, new lending partners.

### Target outcomes (label as targets)
- Share of eligible Pros who see their offers: up sharply from the nav-only baseline.
- Offer acceptance in growth moments: up.
- Guardrails: share of pressure-moment financing taken without ways to bring money in shown first = 0; repayment stress (missed minimums, refinance requests) flat or down; complaints about offers flat.

### Structure (about 12 sections)
Hero → Overview → The problem (offers nobody sees, terms nobody can compare) → What leading fintechs do → Insight (the moment of need is also the moment of risk) → Design challenge → Decisions 1–4 → Final design (overview, estimate moment, payroll moment, agent compare chat) → Outcomes → Reflections

### Screens (about 10–12)
Funding overview · compare view · offer detail with "what affects your offers" · empty state · estimate with materials gap · funding options sheet from the estimate · Home payroll pressure card with ways to bring money in first · slow-season heads-up · @Money chat: needs to matches · @Money chat: "what if I pay early?" · handoff to the partner · mobile version of the estimate moment

---

## Open questions
- Should the two case studies share one AI name and visual language? (Recommended: yes, the same assistant across support and the overview.)
- Which one leads on the portfolio? Case study 1 shows depth in AI systems; case study 2 is more visual and dashboard-led.
- Fidelity: wireframes only, or a clickable prototype for the hero screens?
- Concept 3: does @Money carry over from concept 2, or does Funding stand alone without an agent name? (Recommended: same @Money, for one consistent assistant.)
