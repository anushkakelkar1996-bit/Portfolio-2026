import Link from "next/link";
import { links, sections, type NavLink } from "@/lib/site";
import { ArrowExternal, ArrowInternal } from "./Arrows";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function Item({ link, n, current }: { link: NavLink; n: number; current?: boolean }) {
  const opensNewTab = link.external && link.href.startsWith("http");
  // Number, label, arrow. The arrow column pushes to the sidebar's edge.
  const className =
    "group grid grid-cols-[1.625rem_1fr_auto] items-center gap-x-0.5 py-px text-ui-sm text-fg-muted transition-colors duration-(--dur-fast) hover:text-fg focus-visible:text-fg";
  const inner = (
    <>
      <span className="tabular-nums">{pad(n)}</span>
      <span className="relative w-fit">
        {link.label}
        {/* Hairline that draws in on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-current transition-transform duration-(--dur-ui) ease-soft group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
        />
      </span>
      <span className="flex w-4 justify-end">
        {link.external ? <ArrowExternal /> : <ArrowInternal />}
      </span>
    </>
  );

  return (
    <li className="my-0.5">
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
        <Link
          href={link.href}
          aria-current={current ? "page" : undefined}
          className={`${className} aria-[current=page]:text-fg`}
        >
          {inner}
        </Link>
      )}
    </li>
  );
}

// The numbered index. Numbers continue across both groups, so "Links"
// starts at 04.
export function IndexNav({ current }: { current: string }) {
  return (
    <nav aria-label="Index" className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-1">
      <div>
        <h2 className="label mb-2.5 text-fg-muted">Sections</h2>
        <ul>
          {sections.map((link, i) => (
            <Item
              key={link.href}
              link={link}
              n={i + 1}
              current={link.href.split("#")[0] === current}
            />
          ))}
        </ul>
      </div>
      <div>
        <h2 className="label mb-2.5 text-fg-muted">Links</h2>
        <ul>
          {links.map((link, i) => (
            <Item key={link.href} link={link} n={sections.length + i + 1} />
          ))}
        </ul>
      </div>
    </nav>
  );
}
