import "./hcp.css";

// Coded Housecall Pro screens for the Business Financing case study. The chrome
// (sidebar, top bar, AI Team panel, offer card) follows the live app; the
// customers, offers and amounts are made up. Offer terms follow HCP's
// Business Financing FAQ: Stripe Capital and Pipe charge one flat fee and are
// paid back from sales; Fundbox is a line of credit with fixed weekly
// payments and a hard credit inquiry on the first draw.

const P = {
  home: "M4 11l8-6 8 6v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z",
  cal: "M4 7a2 2 0 012-2h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2zM4 10h16M9 3v4M15 3v4",
  cols: "M4 6.5A1.5 1.5 0 015.5 5h13A1.5 1.5 0 0120 6.5v11a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 17.5zM9.5 5v14M14.5 5v14",
  user: "M12 12.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM5 19c1.5-3.5 4-5 7-5s5.5 1.5 7 5",
  clip: "M7 5h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2zM9 4h6v3H9z",
  wr: "M14.5 5.5a4 4 0 00-5 5L4 16l4 4 5.5-5.5a4 4 0 005-5l-2.5 2.5-2.5-.5-.5-2.5z",
  doc: "M7 3h7l4 4v14H7zM10 12h5M10 16h5",
  chat: "M4 5h16v11H9l-5 4z",
  usd: "M12 20.5a8.5 8.5 0 100-17 8.5 8.5 0 000 17zM14.5 9.2c-.4-.9-1.4-1.4-2.5-1.4-1.5 0-2.5.8-2.5 1.9 0 2.7 5.2 1.4 5.2 4.3 0 1.1-1.1 2-2.7 2-1.2 0-2.2-.6-2.6-1.5M12 6.5v11",
  meg: "M4 10v4h3l7 4V6L7 10zM17 9.5c1 .7 1 4.3 0 5",
  chart: "M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2zM8 16v-3M12 16V9M16 16v-5",
  srch: "M10.5 16.5a6 6 0 100-12 6 6 0 000 12zM15 15l5 5",
  bell: "M6 16v-5a6 6 0 0112 0v5l1.5 2h-15zM10 20h4",
  pin: "M12 21s6-6 6-11a6 6 0 00-12 0c0 5 6 11 6 11z",
  task: "M4 7l2 2 3-3M4 15l2 2 3-3M12 8h8M12 16h8",
  ck: "M20 6L9 17l-5-5",
  back: "M19 12H6M11 6l-6 6 6 6",
  fab: "M4 5h14v10H8l-4 4zM8 9h6M8 12h4",
};

function I({ d, w = 1.7 }: { d: keyof typeof P; w?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={P[d]} />
    </svg>
  );
}

function Spark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </svg>
  );
}

function Lock() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor" />
      <path d="M8 10.5V8a4 4 0 018 0v2.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export function N({ n }: { n: number }) {
  return <span className="hx-n">{n}</span>;
}

type Nav = "jobs" | "financing" | "home";

function Sidebar({ on, money }: { on: Nav; money?: boolean }) {
  return (
    <aside className="hx-sb" aria-hidden="true">
      <div className="hx-logo">
        <i />
        Housecall Pro
      </div>
      <div className="hx-create">+ Create</div>
      <div className={`hx-ni${on === "home" ? " on" : ""}`}>
        <I d="home" />
        Home
      </div>
      <div className="hx-ni">
        <I d="cal" />
        Schedule
      </div>
      <div className="hx-ni">
        <I d="cols" />
        Pipeline
      </div>
      <hr />
      <div className="hx-ni">
        <I d="user" />
        Customers
      </div>
      <div className="hx-ni">
        <I d="clip" />
        Estimates
      </div>
      <div className={`hx-ni${on === "jobs" ? " on" : ""}`}>
        <I d="wr" />
        Jobs
      </div>
      <div className="hx-ni">
        <I d="doc" />
        Invoices
      </div>
      <hr />
      <div className="hx-ni">
        <I d="chat" />
        Inbox
      </div>
      <div className="hx-ni">
        <I d="usd" />
        Money
      </div>
      {money && (
        <>
          <div className="hx-ni sub">Payments</div>
          <div className={`hx-ni sub${on === "financing" ? " on" : ""}`}>Business Financing</div>
          <div className="hx-ni sub">
            Insurance<em>New</em>
          </div>
          <div className="hx-ni sub">Accounting</div>
        </>
      )}
      <div className="hx-ni">
        <I d="meg" />
        Marketing
      </div>
      <div className="hx-ni">
        <I d="chart" />
        Reporting
      </div>
    </aside>
  );
}

function TopBar() {
  return (
    <div className="hx-tb">
      <div className="hx-srch">
        <I d="srch" w={2} />
        Search records
      </div>
      <div className="hx-ics">
        <I d="pin" />
        <I d="bell" />
        <I d="task" />
      </div>
    </div>
  );
}

function Fab() {
  return (
    <span className="hx-fab" aria-hidden="true">
      <I d="fab" w={1.8} />
    </span>
  );
}

function AiHead() {
  return (
    <div className="hx-aih">
      <span className="bk">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d={P.back} />
        </svg>
        Back
      </span>
      <b>AI Team</b>
      <span className="mem">5 members</span>
    </div>
  );
}

function Composer({ advice }: { advice?: boolean }) {
  return (
    <>
      <div className="hx-comp">Ask AI Anything...</div>
      <div className="hx-disc">AI can make mistakes. Review important info.{advice ? " Not financial advice." : ""}</div>
    </>
  );
}

function Src({ children }: { children: React.ReactNode }) {
  return (
    <span className="hx-src">
      <I d="ck" w={2.6} />
      {children}
    </span>
  );
}

function JobPage({ banner, n }: { banner: boolean; n?: boolean }) {
  return (
    <div className="hx-pg">
      <div>
        <div className="hx-crumb">
          <a>Jobs</a> › Job #2041
        </div>
        <div className="hx-row">
          <h4 className="hx-pt">Furnace replacement and ductwork</h4>
          <span className="hx-st ok">Estimate approved</span>
        </div>
        <div className="hx-mut">Lena Park · 418 Alder St · Scheduled Dec 16</div>
      </div>
      {banner && (
        <div className="hx-bnr">
          <span className="dl">$</span>
          <p>
            <b style={{ fontWeight: 600 }}>Materials are due before you&rsquo;re paid.</b> Supplier invoice $6,100 due Dec 14. Lena pays on
            completion, around Dec 22.
          </p>
          {n && <N n={1} />}
          <span className="hx-b pri">See ways to cover it</span>
          <span className="hx-x">✕</span>
        </div>
      )}
      <div className="hx-cd hx-fld">
        <div>
          <span>Job total</span>
          <span className="hx-v">$14,200</span>
        </div>
        <div>
          <span>Materials</span>
          <span className="hx-v">$6,100</span>
        </div>
        <div>
          <span>Customer pays</span>
          <span className="hx-v">On completion</span>
        </div>
        <div>
          <span>Deposit</span>
          <span className="hx-v">None requested</span>
        </div>
      </div>
      <div className="hx-cd" style={{ padding: 0, overflow: "hidden" }}>
        <table className="hx-tbl">
          <thead>
            <tr>
              <th>Line item</th>
              <th className="rt">Qty</th>
              <th className="rt">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>96% AFUE furnace, installed</td>
              <td className="rt">1</td>
              <td className="rt">$8,900.00</td>
            </tr>
            <tr>
              <td>Ductwork, 3 runs</td>
              <td className="rt">3</td>
              <td className="rt">$3,600.00</td>
            </tr>
            <tr>
              <td>Permit and haul away</td>
              <td className="rt">1</td>
              <td className="rt">$1,700.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** The job page before: nothing connects the materials gap to funding. */
export function JobBefore() {
  return (
    <div className="hx" role="img" aria-label="A Housecall Pro job page with a $14,200 approved estimate and no mention of funding">
      <Sidebar on="jobs" />
      <div className="hx-mc">
        <TopBar />
        <JobPage banner={false} />
      </div>
      <Fab />
    </div>
  );
}

/** Hero and final: the job page with @Money's options in the AI Team panel. */
export function JobMoment({ numbered }: { numbered?: boolean }) {
  return (
    <div className="hx ai" role="img" aria-label="Job page with the AI Team panel open, where @Money lists three ways to cover $6,100 in materials">
      <Sidebar on="jobs" />
      <div className="hx-mc">
        <TopBar />
        <JobPage banner n={numbered} />
      </div>
      <div className="hx-ai">
        <AiHead />
        <div className="hx-aib">
          <div className="hx-who">
            <span className="hx-av">$</span>Money
          </div>
          <div className="hx-say">This job needs $6,100 before Lena pays. Here are 3 ways to cover it:</div>
          <div className="hx-opt first">
            <div className="t">
              <span>Request a 40% deposit {numbered && <N n={2} />}</span>
              <span>$5,680</span>
            </div>
            <span className="hx-mut">No cost. Lena approved by text, so a deposit link usually gets paid within a day.</span>
          </div>
          <div className="hx-opt">
            <div className="t">
              <span>Fundbox line of credit</span>
              <span>$6,100</span>
            </div>
            <span className="hx-mut">About $550 in fees · fixed weekly payments · credit check on first draw</span>
          </div>
          <div className="hx-opt">
            <div className="t">
              <span>Pipe {numbered && <N n={3} />}</span>
              <span>$6,100</span>
            </div>
            <span className="hx-mut">$610 flat fee · paid back from sales, no fixed term</span>
          </div>
          <Src>Offer amounts from partners, checked 9:12am {numbered && <N n={4} />}</Src>
          <span className="hx-sug">Send Lena a deposit request</span>
          <span className="hx-sug">Compare all 3 offers</span>
        </div>
        <Composer />
      </div>
    </div>
  );
}

/** Today's Business Financing page, as it is in the live app. */
export function FinancingToday() {
  return (
    <div className="hx" role="img" aria-label="Today's Business Financing page: two locked offer cards from Stripe Capital and Pipe">
      <Sidebar on="financing" money />
      <div className="hx-mc">
        <TopBar />
        <div className="hx-pg">
          <div className="hx-row">
            <h4 className="hx-pt">Business Financing</h4>
            <N n={1} />
          </div>
          <div className="hx-tabs">
            <span className="on">Overview</span>
          </div>
          <div className="hx-today">
            <p className="hl">Set up Payments to unlock capital offers</p>
            <div className="pair">
              {[
                ["Financing offer", "Loans and merchant cash advances through Stripe Capital provide flexible business financing.", "$250,000"],
                ["Capital offer", "Advances through Pipe let you take what you need now and access more anytime, up to your offer limit.", "$200,000"],
              ].map(([t, d, max]) => (
                <div key={t} className="hx-cd hx-oc">
                  <span className="hx-v" style={{ fontSize: 15 }}>
                    {t}
                  </span>
                  <div className="hx-lock">
                    <Lock />
                    Locked
                  </div>
                  <span className="hx-mut hx-sm">{d}</span>
                  <span className="hx-b pri">Set up payments</span>
                  <div>
                    <div className="hx-lb">Maximum offer amount</div>
                    <div className="hx-v">{max}</div>
                  </div>
                  <div>
                    <div className="hx-lb">Speed of funds</div>
                    <div className="hx-v">As soon as 1-2 business days</div>
                  </div>
                  <div>
                    <div className="hx-lb">How you pay</div>
                    <div className="hx-v">
                      Via processing activity <N n={3} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <span className="hx-mut" style={{ fontSize: 11.5 }}>
              No total cost on either card <N n={2} /> · Fundbox and Parafin appear only in the disclosure <N n={4} />
            </span>
          </div>
        </div>
      </div>
      <Fab />
    </div>
  );
}

const OFFERS = [
  {
    p: "Fundbox",
    kind: "Line of credit",
    amt: "Up to $15,000",
    rows: [
      ["You pay back", "$16,350 on $15,000"],
      ["How you pay", "$1,362.50 a week, 12 weeks"],
      ["In a slow month", "Same weekly payment"],
      ["Credit check", "Hard inquiry on first draw"],
      ["Speed of funds", "As soon as next business day"],
    ],
  },
  {
    p: "Pipe",
    kind: "Capital offer",
    amt: "Up to $22,000",
    rows: [
      ["You pay back", "$16,500 on $15,000"],
      ["How you pay", "A share of revenue, no fixed term"],
      ["In a slow month", "You pay less, no minimum"],
      ["Credit check", "None"],
      ["Speed of funds", "As soon as 1-2 business days"],
    ],
  },
  {
    p: "Stripe Capital",
    kind: "Financing offer",
    amt: "Up to $18,000",
    rows: [
      ["You pay back", "$16,650 on $15,000"],
      ["How you pay", "12% of card payments"],
      ["In a slow month", "Less, down to a minimum per period"],
      ["Credit check", "Usually none; no score impact"],
      ["Speed of funds", "As soon as 1-2 business days"],
    ],
  },
];

/** The redesigned Business Financing overview. */
export function FinancingOverview({ numbered }: { numbered?: boolean }) {
  return (
    <div className="hx" role="img" aria-label="Redesigned Business Financing overview with an available amount, ways to bring money in, three comparable offer cards and eligibility factors">
      <Sidebar on="financing" money />
      <div className="hx-mc">
        <TopBar />
        <div className="hx-pg">
          <h4 className="hx-pt">Business Financing</h4>
          <div className="hx-tabs">
            <span className="on">Overview</span>
            <span>Compare</span>
            <span>Activity</span>
          </div>
          <div className="hx-row hx-sp" style={{ alignItems: "flex-end" }}>
            <div>
              <div className="hx-lb">Available to you {numbered && <N n={1} />}</div>
              <div className="hx-big">Up to $55,000</div>
              <span className="hx-mut">From 3 partners · updates as your business changes · checked today 9:12am</span>
            </div>
            <span className="hx-b out">
              <Spark />
              Ask @Money what fits
            </span>
          </div>
          <div className="hx-cd hx-row">
            <span className="hx-v" style={{ marginRight: 4 }}>
              Before you borrow {numbered && <N n={2} />}
            </span>
            <span className="hx-b neu">Chase 3 unpaid invoices · $3,420</span>
            <span className="hx-b neu">Turn on deposits for estimates</span>
            <span className="hx-b neu">Offer customer financing</span>
          </div>
          <div className="hx-row hx-sp">
            <span className="hx-v">Your offers · lowest total cost first</span>
            <span className="hx-b txt">How we rank offers {numbered && <N n={3} />}</span>
          </div>
          <div className="hx-offers">
            {OFFERS.map((o, i) => (
              <div key={o.p} className="hx-cd hx-oc">
                <div className="hx-row hx-sp">
                  <span className="hx-v" style={{ fontSize: 14 }}>
                    {o.p}
                  </span>
                  <span className="hx-st ok">Prequalified</span>
                </div>
                <span className="hx-mut hx-sm">{o.kind}</span>
                <div className="amt">{o.amt}</div>
                <dl>
                  {o.rows.map(([k, v], j) => (
                    <div key={k}>
                      <dt className="hx-lb">
                        {k} {numbered && i === 0 && j === 0 && <N n={4} />}
                        {numbered && i === 0 && j === 3 && <N n={5} />}
                      </dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <span className="hx-b pri">Review offer</span>
              </div>
            ))}
          </div>
          <div className="hx-cd">
            <div className="hx-v" style={{ marginBottom: 10 }}>
              What affects your offers {numbered && <N n={6} />}
            </div>
            <div className="hx-why">
              {[
                ["Card and ACH payments through Housecall Pro", 78, "$38,000 a month, strong"],
                ["Time in business", 55, "3 years · 14 months on Housecall Pro"],
                ["Steadiness month to month", 40, "Winter dips lower it"],
              ].map(([t, w, s]) => (
                <div key={t as string}>
                  {t}
                  <div className="hx-meter">
                    <i style={{ width: `${w}%` }} />
                  </div>
                  <span className="hx-mut">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Fab />
    </div>
  );
}

/** Home in a pressure moment: ways to bring money in come first. */
export function HomePressure({ numbered }: { numbered?: boolean }) {
  return (
    <div className="hx solo" role="img" aria-label="Home with a payroll card listing ways to bring money in before financing">
      <div className="hx-mc">
        <TopBar />
        <div className="hx-pg">
          <div className="hx-cd hx-hc hx-press">
            <h5>
              <span style={{ color: "#ef9159", display: "inline-flex" }}>
                <I d="usd" />
              </span>
              Payroll on Friday, Dec 18
            </h5>
            <div className="hx-row">
              <span style={{ fontSize: 18, fontWeight: 600 }}>Payroll is about $2,100 short</span>
              {numbered && <N n={1} />}
            </div>
            <span className="hx-mut">Payroll $9,850 · expected in your account by Friday $7,300–$8,100</span>
            <div className="hx-step">
              <span className="o">1</span>
              <div className="tx">
                <b style={{ fontWeight: 600 }}>Chase 3 unpaid invoices</b> {numbered && <N n={2} />}
                <div className="hx-mut">$3,420 · these customers usually pay within 2 days of a reminder</div>
              </div>
              <span className="hx-b pri">Review</span>
            </div>
            <div className="hx-step">
              <span className="o">2</span>
              <div className="tx">
                <b style={{ fontWeight: 600 }}>Collect deposits on 2 approved jobs</b>
                <div className="hx-mut">$2,250 · no cost</div>
              </div>
              <span className="hx-b out">Send</span>
            </div>
            <div className="hx-step l">
              <span className="o">3</span>
              <div className="tx">
                <b style={{ fontWeight: 600 }}>If you still need it: draw $2,100 from Pipe</b> {numbered && <N n={3} />}
                <div className="hx-mut">About $210 flat fee · paid back from sales, so a slow week means smaller payments</div>
              </div>
            </div>
          </div>
          <div className="hx-grid2">
            <div className="hx-cd hx-hc">
              <h5>
                <I d="wr" />
                Jobs
              </h5>
              <span className="hx-mut">4 scheduled this week</span>
            </div>
            <div className="hx-cd hx-hc">
              <h5>
                <I d="doc" />
                Invoices
              </h5>
              <span className="hx-mut">14 open · $11,960</span>
            </div>
          </div>
        </div>
      </div>
      <Fab />
    </div>
  );
}

/** @Money comparing offers for a van, then answering "what if I pay early?" */
export function ChatCompare({ numbered }: { numbered?: boolean }) {
  return (
    <div className="hx solo" role="img" aria-label="AI Team panel where @Money compares three offers for a $15,000 van">
      <div className="hx-ai">
        <AiHead />
        <div className="hx-aib">
          <span className="hx-me">
            <span className="hx-men">@Money</span> I need about $15k for a second van by March
          </span>
          <div className="hx-who">
            <span className="hx-av">$</span>Money
          </div>
          <div className="hx-say">All 3 offers cover it. The biggest differences are cost and what happens in a slow month: {numbered && <N n={1} />}</div>
          <table className="hx-cmp">
            <thead>
              <tr>
                <th />
                <th>Fundbox</th>
                <th>Pipe</th>
                <th>Stripe</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Total cost</td>
                <td>$1,350</td>
                <td>$1,500</td>
                <td>$1,650</td>
              </tr>
              <tr>
                <td>Payments</td>
                <td>$1,362/wk</td>
                <td>% of revenue</td>
                <td>12% of cards</td>
              </tr>
              <tr>
                <td>Slow month</td>
                <td>Same</td>
                <td>Less</td>
                <td>Less, w/ min.</td>
              </tr>
              <tr>
                <td>Credit check</td>
                <td>Hard pull</td>
                <td>None</td>
                <td>Usually none</td>
              </tr>
            </tbody>
          </table>
          <Src>From partner offers, 9:12am · your last 3 Januarys {numbered && <N n={2} />}</Src>
          <div className="hx-say">
            Fundbox costs least, but its payment stays the same in January, when your sales usually drop about 30%. Which matters more to you? {numbered && <N n={3} />}
          </div>
          <span className="hx-sug">Lowest cost</span>
          <span className="hx-sug">Payments that flex with slow weeks</span>
          <span className="hx-me">What if I pay Pipe off early?</span>
          <div className="hx-who">
            <span className="hx-av">$</span>Money
          </div>
          <div className="hx-say">
            There&rsquo;s no early payoff fee, but Pipe&rsquo;s $1,500 fee is fixed. Paying early ends repayment sooner without lowering the cost. {numbered && <N n={4} />}
          </div>
        </div>
        <Composer advice />
      </div>
    </div>
  );
}
