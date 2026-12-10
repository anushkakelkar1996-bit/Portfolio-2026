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
