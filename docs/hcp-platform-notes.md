# Housecall Pro platform notes (read 5 Dec 2026)

Notes from the live app (pro.housecallpro.com, trial account), the screenshot set and UI reference in `~/Downloads/HCP case studies/`, and Kareem El Kady's disputes case study. Use these when drawing HCP screens for the concept case studies.

## Design system (the source is `HCP case studies/Housecall Pro UI Reference/tokens.css`)
- **Font:** Manrope (fallback Open Sans).
  - Body text: 13.125px with 0.14px letter spacing.
  - Tables: 14px.
  - Page titles: 26.25px at weight 500.
  - Buttons, table headers and pills: weight 600. Nothing is heavier than 600.
  - Exception: the AI Team panel's title is Open Sans 700 at 16px.
- **Colour:**
  - Primary blue: #0057ff.
  - Page background: #fafbff. Cards: #ffffff.
  - Text: #15181d. Muted text: #6b7487.
  - Search field fill: #f1f5ff.
  - Table header row: #f5f5f5. Dividers: #e0e0e0.
  - Pending status pill (e.g. Unscheduled): #ffe082 with ink text.
- **Shape:**
  - Every text button is a full pill (200px radius).
  - Cards, the search field and square icon buttons: 8px radius.
  - Active nav item and status pills: 4px radius.
  - Cards use the MUI elevation-1 shadow.
- **Buttons:**
  - Primary: solid blue.
  - Outlined, blue: for actions ("Actions", "Create estimate").
  - Outlined, dark: for neutral choices ("Book a demo").
  - Dark filled: "Upgrade now".
- **Offer card (Business Financing):**
  - Title at 16.9px / 600, a big "Locked" at 37.5px / 600, and a primary "Set up payments" button.
  - Label/value rows: the label is 11.25px uppercase in #757575 ("MAXIMUM OFFER AMOUNT", "SPEED OF FUNDS", "HOW YOU PAY"), the value 11.25px / 600.
- **AI Team chat panel:**
  - Slides in from the right as "Chats". Two tiles at the top: AI Team (sparkle icon) and Support.
  - Below them, the conversation list: people, AI Team, Lead Form, Thumbtack, Job inbox, Angi Leads.
  - Inside AI Team: "← Back", the title "AI Team", and "4 members" as a blue link.
  - @Help greets the user. Suggested questions are right-aligned bubbles: fill #f1f8fe, blue text at 14px / 500, 16px radius, 9px × 15px padding.
  - The input reads "Ask AI Anything...". Under it: "AI can make mistakes. Review important info." at 12px, muted.
  - A blue round chat button sits at the bottom right of every page.

## App structure
- **Sidebar (white, 264px wide):**
  - "Housecall Pro" logo, then the blue "+ Create" button.
  - Home, Schedule, Pipeline (premium).
  - Customers, Leads, Estimates, Jobs, Invoices.
  - Inbox ▾.
  - Money ▾: Payments, Business Financing, Insurance (New), Accounting (premium), Tax (premium).
  - Marketing ▾: Dashboard, Reviews, Online Booking, Website (premium).
  - Reporting ▾, Team ▾.
  - Price book, My Apps ›.
  - At the bottom: Settings and the user's avatar.
- **Top bar:** "Search records", then icons for location, notifications, tasks and history.
- **List pages:**
  - A title with the record count underneath, and a settings gear on the right.
  - A white card containing, in order:
    - a search field, Filter and Edit-columns icon buttons, a "Filter view: System default" menu, and on the right an outlined "Actions" button and a primary "+ Create …" button
    - status tabs (All, Scheduled, …) and a "STATUS 4 active" chip
    - the table, with "Rows per page" and page arrows below it
- **Home:**
  - Blue info banners at the top (e.g. "0% fees on your first $2,500…" with "Set up payments").
  - A setup checklist with a progress bar and an "Ask AI team" button.
  - A grid of cards (Estimates, Jobs, Invoices, Service Plans), then "Week to date".
- **Empty states:** a centred illustration, a heading, one line of text, then a primary and an outlined button.
- **Locked premium features:** an upsell page (e.g. Pipeline) with a "Select plan" button.

## Business Financing today
- **Where it lives:** Money › Business Financing, with a single tab, "Overview".
- **Locked until Payments is set up:** the headline reads "Set up Payments to unlock capital offers."
- **Two offer cards:**
  - "Financing offer": Stripe Capital loans and merchant cash advances, up to $250,000.
  - "Capital offer": Pipe advances, up to $200,000.
  - Both say speed of funds is "as soon as 1-2 business days" and how you pay is "Via processing activity". Neither shows the total cost.
- **Below the cards:** a customer story ("From a $15K offer to a fully booked season", Ridgeline Well & Pump).
- **Disclosure:** names Pipe, Stripe, Fundbox and Parafin, and says HCP isn't a broker. Stripe Capital loans are issued by Celtic Bank; YouLend provides its merchant cash advances.
- **Payments:** Money › Payments has tabs for Payouts, Disputed transactions, Consumer financing and Card reader (per the disputes prototype). It was empty on the trial account.

## Housecall Pro AI (from the disputes case study prototype)
- A full-page AI workspace:
  - Left: "Housecall Pro AI" with a sparkle, a "+ New conversation" button, Activity, Conversations, and saved threads ("Edit dispute", "Invoice follow up").
  - Centre: the chat, with suggestion chips and an "Ask anything…" input that has an Auto-approve lock toggle and a microphone.
  - Right: an artifact panel showing the generated document with its version, "AI generated · Preview only", and Submit.
- The pattern on the dispute page: a blue info banner ("AI Dispute Submission is On", with "Turn off" and "Got it"), a yellow deadline banner, and radio choices to use the AI package, build your own, or accept the dispute.
