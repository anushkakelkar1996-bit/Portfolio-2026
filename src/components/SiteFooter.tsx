import { lastUpdated, links, site } from "@/lib/site";
import { LocalTime } from "./LocalTime";

const stamp = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
}).format(lastUpdated);

export function SiteFooter() {
  return (
    <footer className="mt-section border-t border-rule">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-gutter py-10 text-caption text-fg-muted md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-fg">Designed and coded by {site.shortName}</p>
          <p>
            Last updated <time dateTime={lastUpdated.toISOString()}>{stamp}</time>
          </p>
        </div>
        <div className="flex flex-col gap-1 md:items-end">
          <ul className="flex gap-4">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-fg underline decoration-rule underline-offset-4 transition-colors duration-(--dur-ui) hover:decoration-fg"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <LocalTime city={site.city} timeZone={site.timeZone} />
        </div>
      </div>
    </footer>
  );
}
