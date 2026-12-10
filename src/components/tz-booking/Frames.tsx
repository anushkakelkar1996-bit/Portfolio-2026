// Device frames for case study screens: a desktop browser bar.
// Phone frames and zoomed close-ups are CSS-only (see booking.css).
export function BrowserBar({ url }: { url: string }) {
  return (
    <div className="tzb-bb" aria-hidden="true">
      <span className="tzb-bb-dots"><i /><i /><i /></span>
      <span className="tzb-bb-url">
        <svg width="10" height="11" viewBox="0 0 10 11" fill="none"><rect x="1.2" y="4.6" width="7.6" height="5.4" rx="1.4" stroke="currentColor" strokeWidth="1.1" /><path d="M3 4.6V3.2a2 2 0 0 1 4 0v1.4" stroke="currentColor" strokeWidth="1.1" /></svg>
        {url}
      </span>
      <span className="tzb-bb-end" />
    </div>
  );
}

export const WORDMARK = "data:image/png;base64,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";

const ico = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

// Right side of an in-app top bar: search, help, bell with unread dot, avatar menu.
export function NavRight({ who = "client", compact = false }: { who?: "client" | "therapist"; compact?: boolean }) {
  const t = who === "therapist";
  return (
    <span className={"tzb-nr" + (compact ? " c" : "")}>
      {!compact && (
        <span className="tzb-nr-search">
          <svg width="14" height="14" viewBox="0 0 24 24" {...ico}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4-4" /></svg>
          {t ? "Search clients" : "Search therapists"}
          <kbd>⌘K</kbd>
        </span>
      )}
      {!compact && (
        <span className="tzb-nr-ic" title="Help">
          <svg width="17" height="17" viewBox="0 0 24 24" {...ico}><circle cx="12" cy="12" r="9" /><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6" /><path d="M12 17.2h.01" /></svg>
        </span>
      )}
      <span className="tzb-nr-ic">
        <svg width="17" height="17" viewBox="0 0 24 24" {...ico}><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
        <i />
      </span>
      <span className="tzb-nr-me">
        <span className={"tzb-av" + (t ? " t" : "")} />
        {!compact && <span className="tzb-nr-n"><b>{t ? "Dr. Meera Rao" : "Rhe K."}</b><em>{t ? "Rao Counseling" : "Anxiety plan"}</em></span>}
        <svg width="12" height="12" viewBox="0 0 24 24" {...ico}><path d="M6 9l6 6 6-6" /></svg>
      </span>
    </span>
  );
}
