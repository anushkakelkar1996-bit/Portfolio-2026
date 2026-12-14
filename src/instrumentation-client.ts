import posthog from "posthog-js";

// Visitor analytics (PostHog). Runs once, before the site hydrates.
//
// What it records: every page view and how long it stayed open, where the
// visit came from (referrer, UTM tags, ?ref=), country/city, device, scroll
// depth, clicks, and a session replay. The dashboard lives at posthog.com.
//
// ?ref=toggl on any link you send tags the visit with "toggl", so you can
// tell which application brought someone in.
//
// Your own visits: open the site once with ?notrack=1 on each browser you
// use and it stops counting you. ?notrack=0 turns it back on.

// Project key. Public by design (it can only send events, not read them).
const key =
  process.env.NEXT_PUBLIC_POSTHOG_KEY || "phc_swqajmSx6TYCDLUaN28bL3u9SrswCdwBmS9LfgAeasgh";
const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const debugLocal = process.env.NEXT_PUBLIC_POSTHOG_LOCAL === "1";

if (key && (!isLocal || debugLocal)) {
  posthog.init(key, {
    // Sent through our own domain (see rewrites in next.config.ts) so
    // ad blockers don't drop recruiters' visits.
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    person_profiles: "always",
    capture_pageview: "history_change",
    capture_pageleave: true,
    autocapture: true,
    capture_dead_clicks: true,
    enable_heatmaps: true,
    disable_session_recording: false,
    loaded(ph) {
      const params = new URLSearchParams(window.location.search);

      const notrack = params.get("notrack");
      if (notrack === "1") ph.opt_out_capturing();
      if (notrack === "0") ph.opt_in_capturing();

      const ref = params.get("ref")?.trim().toLowerCase().slice(0, 60);
      if (ref) {
        // On every event in this visit, and on the visitor's profile:
        // the first ref that ever brought them, and the latest one.
        ph.register_for_session({ ref });
        ph.setPersonProperties({ latest_ref: ref }, { first_ref: ref });
      }
    },
  });

  // Named events for the clicks that matter most, so they read clearly in
  // the dashboard instead of as anonymous link clicks.
  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const from = window.location.pathname;
      if (href.endsWith("resume.pdf")) posthog.capture("resume_opened", { from });
      else if (href.startsWith("mailto:")) posthog.capture("email_clicked", { from });
      else if (href.includes("linkedin.com")) posthog.capture("linkedin_clicked", { from });
      else if (a.host && a.host !== window.location.host)
        posthog.capture("outbound_link_clicked", { from, to: a.href });
    },
    { capture: true },
  );
}
