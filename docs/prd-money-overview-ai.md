# PRD: Money on Home, with @Money in the AI Team

**Status:** Draft v0.1 (concept / practice exercise, not a real Housecall Pro document)
**Author:** Anushka Kelkar, Product Design
**Last updated:** 2026-12-04
**Related:** [Concept brief](hcp-ai-case-study-concepts.md) (case study 2)

---

## 1. TL;DR

Owners find out about money problems after they happen: an invoice that went stale, a deposit that came in short because of Capital repayment, a payroll week that's tight. Today the Home screen shows how many jobs were done and how much revenue was earned, but not where the money stands or what to do about it.

We'll add a **Money section to Home** and a new **@Money teammate to the AI Team** that:
1. Shows exact money numbers (collected, deposits landing, unpaid, Capital repaid).
2. Surfaces 3–5 things that need attention, each with its reasoning and one action.
3. Follows up on unpaid invoices for the owner, within permissions the owner sets.
4. Explains Capital repayment and financing using the owner's own numbers.

Every action @Money can take is governed by **per-action controls and an activity log**, modeled on Mercury's Agent Controls (Nov 2026).

---

## 2. Background

### 2.1 What exists today (from current Home designs)
- **Dark top nav:** Home, Inbox, Schedule, Customers, Pipeline, My Money, Reporting, Price Book.
- **AI hero banner:** a gradient blue-to-lilac banner with a greeting ("Hi Sarah, what should we dive into today?"), a prompt box and suggestion chips with a sparkle icon (Meet my AI team, Set up payments, Add an employee, Create an invoice).
- **Get-started cards:** Estimates, Jobs, Invoices, Service Plans, each with a short description and an outlined pill button.
- **"Today" KPI strip:** job revenue earned, jobs completed, average job size, total new jobs booked, new jobs booked online. Uppercase labels, info icons, green and red delta pills.
- **Employee status** next to a map.
- **AI Team right rail (Beta):** a trio of agent avatars, a history icon, chat bubbles, a named agent (@Help) that answers with numbered steps and a **Sources** list, a smiley-face rating, a "Generating…" state, an "Ask anything" composer, and the disclaimer "AI can make mistakes. Review important info."

**What's missing:** money appears on Home only as *job revenue earned*. Collections, deposits, repayment and cash outlook live under My Money and are only visible if the owner goes looking. The AI Team can explain how to use the product (@Help) but can't reason about, or act on, the owner's money.

### 2.2 Housecall Capital (made up for this concept)
A revenue-based advance of $20k–$150k, repaid automatically as **12% of every card payment** processed through Housecall Pro Payments, until the advance plus a flat fee is repaid.

### 2.3 Market context (2026)
| Company | Release | What we take from it |
|---|---|---|
| Mercury | Agent Controls (Nov 2026): connected agents, what each can do, activity log | One controls page per agent, settings per action, a full log |
| Mercury | Command (Jun 2026), Books (Sep 2026): confirm before acting | Money actions always confirm |
| Stripe | Treasury for agents: read vs. act, approval thresholds | Autonomy depends on the action and the amount |
| Brex | Review and Audit agents: auto-handle routine work, surface exceptions | The AI feed shows exceptions only, not everything |
| Intuit | Payments Agent: predicts late payers, sends reminders automatically (~5 days faster) | Collections is a proven AI use case |
| Housecall Pro | Feb 2026: Klarna installments, payroll | Installments can be offered in reminders |

---

## 3. Problem

### 3.1 Problem statement
> Owners find out about money problems after they happen. How might we give owners one place that shows where their money stands, surfaces what needs attention, and lets them hand off follow-up work, with confidence that they stay in control?

### 3.2 Who feels it
| Persona | Description | Money pain |
|---|---|---|
| **Owner-operator (primary)** | Runs a 3–10 person HVAC or plumbing shop; checks Home on desktop in the morning and on mobile between jobs | Doesn't know who owes what; deposits don't match expectations; chasing customers feels awkward |
| **Office manager (secondary)** | Handles invoicing, payments and reconciliation | Manual reminder work; answers "Why is the deposit short?" for the owner |
| **Technician (excluded)** | Field staff | Should never see Capital or debt information |

### 3.3 Evidence (hypothetical, to validate in research)
- About 30% of invoices are unpaid after 30 days. Most owners send one reminder at most.
- "Why is my deposit short?" is the top Capital support topic (see case study 1).
- Owners with an advance are more likely to hit a cash shortfall in slow seasons.
- In interviews, owners say they want help chasing payments but worry about "a bot texting my customers" and "software touching my money."

### 3.4 Key insight
**Owners don't need more charts. They need to know what needs them today, and to trust whatever is acting on their behalf.** Trust comes from control and visibility, not from the AI being smart.

---

## 4. Goals and non-goals

### 4.1 Product goals
1. Owners can see where their money stands in under 10 seconds on Home.
2. Owners get paid faster on invoices, without damaging customer relationships.
3. Owners with a Capital advance understand repayment and see tight weeks coming.
4. Owners feel in control of everything the AI does with their money and their customers.

### 4.2 Non-goals (v1)
- @Money moving money on its own (extra payments and transfers always confirm).
- Proactively offering new Capital advances on Home.
- Payroll automation (a separate initiative).
- Accounting and bookkeeping (QuickBooks stays the system of record).
- Voice.
- Technician-facing money views.

### 4.3 Design goals and principles
| Principle | What it means in practice |
|---|---|
| **Exact before smart** | Money numbers come from the ledger and appear in a strip with no AI. AI content is always visibly labeled as AI. |
| **Show your work** | Every AI card says what it noticed, why, and which data it used, with sources the way @Help already shows them. |
| **Permission, not presumption** | @Money does nothing outside what the owner has allowed for that action. Defaults are conservative. |
| **Restraint is a feature** | At most 5 cards. "Nothing needs you today" is a real, designed state. |
| **The owner's voice, the owner's customers** | Reminders sound like the business, not like Housecall Pro or a robot. |
| **Fits the house** | Reuses Home's banner, cards, KPI strip and the AI Team rail. No new visual language. |

---

## 5. Success metrics

| Type | Metric | Target (hypothesis) |
|---|---|---|
| **North star** | Median days to get paid on invoices, for owners using @Money follow-ups | −5 days |
| Adoption | Weekly active owners who act on at least 1 Money card | 40% |
| Trust | Owners who move at least one action from "ask first" to "automatic" within 30 days | 25% |
| Capital | Owners with an advance who miss payroll or overdraw | −40% |
| Support | "Why is my deposit short?" contacts | −50% |
| Quality | Share of Money cards acted on vs. dismissed as "not useful" | >2:1 |
| **Guardrail** | Reminders sent to customers who had already paid | ≈ 0 |
| **Guardrail** | Customer complaints or opt-outs from reminders | No increase vs. baseline |
| **Guardrail** | Financing content shown during a forecast cash crunch | 0 |
| **Guardrail** | Forecast accuracy: actual outcome lands inside the predicted range | ≥ 80% |

---

## 6. User stories

**Owner**
- When I open Home in the morning, I want to see what money came in and what's landing, so I know where I stand.
- When an invoice is going stale, I want something to follow up for me in my voice, so I don't have to have an awkward conversation.
- When a deposit is smaller than expected, I want to see exactly why, so I don't have to call support.
- When payroll is coming, I want a warning if it's going to be tight, while I still have time to act.
- When I let @Money do something, I want to see everything it did and undo it if needed.
- When I have a Capital advance, I want to know how much is left and roughly when I'll be done.

**Office manager**
- When reminders go out, I want them logged on the invoice, so I can answer customer questions.
- I want to see invoices and collections, but Capital should be visible to me only if the owner allows it.

---

## 7. Solution

### 7.1 Overview
Two additions that work together:
1. **Money on Home:** a new section between the get-started cards and the "Today" KPI strip.
2. **@Money in the AI Team:** a new teammate in the existing right rail, next to @Help, with its own controls page.

```
┌──────────────────────────── dark top nav ─────────────────────────────┐
│ AI hero banner (existing) + new chip: "Check my money"   │ AI Team    │
├──────────────────────────────────────────────────────────┤ @Help      │
│ MONEY                                     Controls ⚙     │ @Money ●   │
│ ┌ Collected ┐┌ Landing ┐┌ Unpaid ┐┌ Capital repaid ┐     │            │
│ │ $8,420    ││ $3,578  ││ $11,960││ $14,200 / $40k │     │ chat with  │
│ │ this week ││ Thu     ││ 14 inv.││ ~Mar–Apr payoff│     │ sources +  │
│ └───────────┘└─────────┘└────────┘└────────────────┘     │ actions    │
│ ✦ NEEDS YOUR ATTENTION (from @Money)                     │            │
│ ┌ 4 invoices likely to go past 30 days · $6,240        ┐ │            │
│ │ Why: these customers pay after a 2nd reminder         │ │            │
│ │ [Review & send]  Not useful                          ┘ │            │
│ ┌ Payroll on the 15th looks ~$2.1k tight               ┐ │            │
│ │ [See 30-day outlook]                                 ┘ │            │
├──────────────────────────────────────────────────────────┤            │
│ Today KPI strip (existing) · Employee status + map       │ Ask anything│
└──────────────────────────────────────────────────────────┴────────────┘
```

### 7.2 Requirements

**P0: must have for launch**

*A. Money strip (exact numbers, no AI)*
- A1. Four tiles: **Collected** (this week), **Landing** (next deposit amount and date), **Unpaid** (total and count), **Capital** (repaid / total, only if there's an active advance).
- A2. Tapping a deposit opens a breakdown: collected → Capital repayment → processing fees → deposited, each linked to its jobs and payouts.
- A3. Visual style matches the "Today" KPI strip (uppercase labels, info icons, delta pills).
- A4. No AI-generated text inside the strip.

*B. Needs your attention (AI feed)*
- B1. Up to 5 cards, ranked (see 8.3). Each has a ✦ mark and "from @Money" so it's clearly AI.
- B2. Card anatomy: **headline** (what) → **reason** (why, in the owner's own data) → **one primary action** → "Not useful" / "Already handled."
- B3. "Why am I seeing this?" expands to show the data behind it, with Sources styled like @Help's.
- B4. Empty state: "Nothing needs you today," plus one line of good news when it's true ("All invoices from last week are paid").
- B5. Card types at launch: invoices at risk, payroll tight, deposit explanation, Capital progress milestone.

*C. Invoice follow-up*
- C1. "Review & send" opens a drawer: which invoices, the drafted message for each, the channel (SMS / email) and the timing.
- C2. Drafts use the business name and the owner's tone setting (friendly / direct), and include the payment link.
- C3. Payment status is re-checked right before sending; reminders never go to customers who have already paid.
- C4. Sent reminders appear on the invoice timeline and in the @Money activity log.
- C5. There's a short window to cancel after confirming: "Sending in 10s — Undo."

*D. @Money in the AI Team rail*
- D1. A new teammate avatar in the existing AI Team trio, with a role description: "Keeps an eye on your money and follows up for you."
- D2. Answers money questions with the owner's real numbers and a Sources list (payouts, invoices, the Capital agreement).
- D3. Can propose actions in chat, shown as an action card that needs confirmation, never sent silently.
- D4. Hands off to @Help for how-to questions and to Capital Support for hardship or disputes.

*E. Controls and activity log*
- E1. A controls page (Settings → AI Team → @Money) that lists each action and its permission level (see 8.1).
- E2. An activity log of everything @Money drafted, sent, suggested or was dismissed, with who approved it and when.
- E3. Role visibility: owner sees all; office manager sees invoices and the activity log (Capital only if allowed); technicians see none.
- E4. A pause switch: "Pause @Money" stops all automatic actions immediately.

**P1: fast follow**
- 30-day cash outlook band (money in vs. money out, with payroll and repayment markers).
- Offering installments (Klarna) in reminders for large invoices, if the owner turns it on.
- A weekly money digest (email or push).
- "Make an extra Capital payment" as an action card that always requires confirmation.

**P2: later**
- Mobile-first Money tab.
- Recognizing the owner's own phrasing ("Tell me before anything over $1k").
- Connecting outside bank accounts for a more complete forecast.

### 7.3 Entry points
- A new hero banner chip: **"Check my money."**
- The Money section on Home.
- The AI Team rail (@Money).
- An "Ask @Money" link on invoice and payout detail pages.

---

## 8. How @Money behaves

### 8.1 Permissions
| Action | Default | Options | Never |
|---|---|---|---|
| Explain deposits, repayment, invoices | On | On / off | — |
| Draft invoice reminders | On | On / off | — |
| Send invoice reminders | **Ask first** | Ask first / automatic under $X / off | Sending to a customer who has paid |
| Offer installments in a reminder | Off | Off / ask first | Automatic |
| Make an extra Capital payment | **Always asks** | — | Automatic |
| Change Capital repayment terms | — | — | Always people only (Capital Support) |
| Offer a new Capital advance | — | — | v1: never on Home or in the feed |

Permission levels map to the **Suggest → Confirm → Execute** pattern. Moving up a level is a deliberate owner choice and is recorded in the log.

### 8.2 Demoting autonomy automatically
If any of these happen, automatic sending switches back to "ask first" and the owner is told why:
- A customer replies negatively or opts out.
- A reminder was sent in error.
- Payment data is stale (for example, a payments sync is delayed).

### 8.3 Ranking cards
Score = **dollar impact × urgency × confidence × how easy the action is**, with these rules:
- Time-critical items (payroll in the next 5 days, a dispute deadline) always rank first.
- At most 2 cards of the same type.
- A card the owner dismissed doesn't come back for 7 days unless the amount at stake grows by more than 50%.
- No financing-related card while the forecast shows a cash crunch, other than explanations.

### 8.4 Language rules
- Information, not advice: "You could…", not "You should…"
- Ranges for predictions: "late March to mid-April," never a single date.
- Capital vocabulary is locked: "advance," never "loan"; no "APR"; no "you qualify."
- Calm, no alarm: "Payroll on the 15th looks tight," not "You're going to be short!"
- When data is missing, say so: "I can't see cash or check payments, so this may be low."

### 8.5 Where numbers come from
Numbers come from deterministic services (the ledger, payouts, invoices, the Capital servicing system). The language model only writes the explanation and ranks the cards. Before anything is displayed, a check confirms every number in the AI text matches its source. If a check fails, the card isn't shown.

---

## 9. Trade-offs and decisions

### 9.1 Where money lives: on Home vs. a separate dashboard
| Option | Pros | Cons |
|---|---|---|
| A. Keep it in My Money only | No change to Home; clean | Owners don't go there; problems stay hidden |
| **B. Money section on Home** ✅ | Seen daily; puts money next to operations | Home gets longer; competes with get-started cards |
| C. Replace the "Today" strip | Simple | Loses operational KPIs owners rely on |

**Decision: B.** Get-started cards collapse once an owner is set up (they already finished those steps), which frees the space.

### 9.2 One agent or several
| Option | Pros | Cons |
|---|---|---|
| A. Separate agents (@Collections, @Capital, @Cash) | Narrow jobs; clear boundaries | Crowds the AI Team; owners don't think in these categories |
| **B. One @Money teammate** ✅ | Matches how owners think ("my money"); one controls page | Broader scope to keep reliable |
| C. Let @Help do money too | No new agent | Mixes how-to help with acting on money; harder to set permissions |

**Decision: B.** It fits the existing AI Team model, where each teammate has a clear role.

### 9.3 Feed vs. chat as the main surface
| Option | Pros | Cons |
|---|---|---|
| A. Chat only (ask @Money) | Flexible | Owners have to know what to ask; problems stay hidden |
| B. Feed only | Proactive | Can't answer follow-up questions |
| **C. Feed on Home + chat in the rail** ✅ | Proactive and flexible; the rail already exists | Two places to keep consistent |

**Decision: C.** The feed raises issues; the rail answers questions. Tapping "Ask about this" on a card opens the rail with that card as context.

### 9.4 Default autonomy for reminders
| Option | Pros | Cons |
|---|---|---|
| A. Automatic by default | Fastest results | Breaks trust the first time something goes wrong; complaint risk |
| **B. Ask first, with a prompt to automate later** ✅ | Builds trust; the owner sees quality first | Slower early impact |
| C. Off by default | Safest | Low adoption |

**Decision: B.** After 5 approved reminder batches in a row with no edits, suggest: "Want me to send these automatically under $500?"

### 9.5 Showing forecast uncertainty
| Option | Pros | Cons |
|---|---|---|
| A. A single number or date | Easy to read | False precision; hurts trust when it's wrong |
| B. Percentages ("72% likely") | Precise | Most owners don't think this way |
| **C. Ranges and plain words ("likely," "looks tight")** ✅ | Honest and readable | Less exact |

### 9.6 Financing on Home
| Option | Pros | Cons |
|---|---|---|
| A. Show advance offers in the feed | Revenue for Housecall Pro | Conflict of interest; predatory if shown to owners in cash stress |
| **B. Explain existing advances only; offers stay in My Money** ✅ | Trustworthy | Fewer offers seen |

**Decision: B for v1.** Revisit with clear rules (never during a forecast crunch, frequency caps) and compliance review.

---

## 10. Risks and mitigations
| Risk | Mitigation |
|---|---|
| A wrong number in an AI card | Numbers come from deterministic services; a check blocks the card if they don't match |
| A reminder goes to a customer who paid | Payment status re-checked before sending; undo window; automatic demotion if it happens |
| Reminders hurt customer relationships | Owner's tone setting, frequency caps, stopping on negative replies, opt-outs honored |
| Owners see @Money as upselling | No advance offers on Home in v1; processing-cost tradeoffs disclosed when suggesting card payments |
| Forecasts are wrong | Ranges, accuracy tracked as a guardrail, honest copy when it misses ("This came in lower than expected") |
| Debt information visible to the wrong people | Role-based visibility; techs never see Capital |
| Alert fatigue | Max 5 cards, dismissals suppressed for 7 days, "Nothing needs you" state |
| Compliance (financing language) | Locked Capital vocabulary, legal review of templates, copy never contradicts official disclosures |

---

## 11. States and edge cases
- **New owner, no data yet:** no Money section; the hero chip says "Set up payments."
- **No Capital advance:** the Capital tile is hidden; no repayment content anywhere.
- **Payments sync delayed:** a "Data as of 9:14am" label appears; automatic actions pause.
- **Deposit in transit or failed:** the deposit shows as "landing" or "failed," with a fix action (update bank details).
- **Customer already paid by check:** the owner can mark it paid from the reminder drawer; @Money learns that this customer often pays by check.
- **Owner pauses @Money:** a persistent banner in the rail says "@Money is paused"; the feed still shows information but no actions.
- **Office manager without Capital access:** the Capital tile and Capital cards are hidden, not blurred.
- **@Money can't answer:** it says so, offers @Help or Capital Support, and never guesses.

---

## 12. Rollout
1. **Internal and design partners (20 shops):** feed and chat read-only; reminders ask first.
2. **Beta, 10% of Payments customers:** A/B test the Money section vs. no Money section; measure days to get paid and support contacts.
3. **Opt-in automatic sending** for reminders, once the "sent to a customer who already paid" guardrail stays at about 0 for 4 weeks.
4. **General availability**, with the Beta tag kept on the AI Team rail.

---

## 13. Open questions
1. Should @Money have a persona like @Help, or be more neutral given that it's about money?
2. What's the right threshold for automatic reminders? Should a sensible default (e.g. $500) come from industry data?
3. Should reminders come from Housecall Pro's number or the business's number? This matters for customer trust and deliverability.
4. Can office managers approve reminders, or only owners?
5. How does @Money hand off to Capital Support (case study 1's assistant) without making the owner repeat themselves?

---

## 14. Appendix

### 14.1 Patterns used (aiuxplayground.com)
Per-Action Autonomy, Suggest / Confirm / Execute, Granular Consent, Activity Log, Audit Trail, Agent Payment Approval, Time-Delayed Execution, Reversibility Marking, Escalation Thresholds, Citations, Confidence Indicators, Failure Disclosure, Progressive Disclosure, Feedback Loops, Agent Identity.

### 14.2 Design language to reuse (from current Home designs)
- Dark top nav; white page; cards with soft shadows and rounded corners.
- AI moments use the **blue-to-lilac gradient** and a **purple sparkle ✦**; @Money cards use a light version of the same treatment so AI is always recognizable.
- Outlined pill buttons for secondary actions; filled purple for the primary AI action ("Ask something else").
- KPI style: uppercase label, info icon, large number, green or red delta pill.
- AI Team rail: avatar trio, history icon, light blue user bubbles, agent name above each answer, a Sources list, smiley rating, "Generating…" state, "Ask anything" composer and the "AI can make mistakes" disclaimer.

### 14.3 References
- Mercury release notes: https://mercury.com/releases?category=Intelligence
- Stripe Treasury for agents: https://stripe.com/newsroom/news/treasury-for-agents
- Intuit AI agents: https://investors.intuit.com/news-events/press-releases/detail/1258/intuit-introduces-ground-breaking-virtual-team-of-ai-agents-to-fuel-growth-for-businesses
- Housecall Pro Feb 2026 release: https://www.housecallpro.com/resources/february-2026-product-updates/
- AI UX Playground: https://aiuxplayground.com
