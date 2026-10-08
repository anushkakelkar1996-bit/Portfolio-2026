import Link from "next/link";
import { links, sections, type NavLink } from "@/lib/site";
import { ArrowExternal, ArrowInternal } from "./Arrows";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function Item({ link, n }: { link: NavLink; n: number }) {
  const opensNewTab = link.external && link.href.startsWith("http");
  const className =
    "group grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-2 py-1";
  const inner = (
    <>
      <span className="meta text-fg-muted transition-colors duration-(--dur-ui) group-hover:text-accent">
        {pad(n)}
      </span>
      <span className="relative w-fit">
        {link.label}
        {/* Hairline that draws in on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-current transition-transform duration-(--dur-ui) ease-soft group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
        />
      </span>
      {link.external ? <ArrowExternal /> : <ArrowInternal />}
    </>
  );

  return (
    <li>
      {link.external ? (
        <a
          href={link.href}
          className={className}
          {...(opensNewTab && { target: "_blank", rel: "noopener noreferrer" })}
        >
          {inner}
          {opensNewTab && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      ) : (
        <Link href={link.href} className={className}>
          {inner}
        </Link>
      )}
    </li>
  );
}

// The numbered index. Numbers continue across both groups, so "Links"
// starts at 04.
export function IndexNav() {
  return (
    <nav
      aria-label="Index"
      className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-1"
    >
      <div>
        <h2 className="meta mb-3 text-fg-muted">Sections</h2>
        <ul>
          {sections.map((link, i) => (
            <Item key={link.href} link={link} n={i + 1} />
          ))}
        </ul>
      </div>
      <div>
        <h2 className="meta mb-3 text-fg-muted">Links</h2>
        <ul>
          {links.map((link, i) => (
            <Item key={link.href} link={link} n={sections.length + i + 1} />
          ))}
        </ul>
      </div>
    </nav>
  );
}
