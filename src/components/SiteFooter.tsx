import { lastUpdated, site } from "@/lib/site";

const stamp = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
}).format(lastUpdated);

// Small, quiet, set well below the content.
export function SiteFooter() {
  return (
    <footer className="mt-32">
      <div className="mx-auto flex min-h-19 max-w-page flex-wrap gap-x-6 gap-y-1 px-gutter py-2.5 font-mono text-[0.6875rem] text-fg-muted">
        <p>Designed and coded by {site.shortName}</p>
        <p>
          Last updated <time dateTime={lastUpdated.toISOString()}>{stamp}</time>
        </p>
      </div>
    </footer>
  );
}
