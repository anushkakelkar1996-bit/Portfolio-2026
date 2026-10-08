import { lastUpdated, site } from "@/lib/site";

const stamp = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
}).format(lastUpdated);

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="meta mx-auto flex max-w-page flex-col gap-2 px-gutter py-8 text-fg-muted sm:flex-row sm:justify-between">
        <p>Designed and coded by {site.shortName}</p>
        <p>
          Last updated{" "}
          <time dateTime={lastUpdated.toISOString()}>{stamp}</time>
        </p>
      </div>
    </footer>
  );
}
