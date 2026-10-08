import Link from "next/link";
import { site } from "@/lib/site";

// Inner pages get a quiet top bar instead of the hero. Flat paper, no
// atmosphere.
export function SubpageHeader() {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-page items-baseline justify-between gap-4 px-gutter py-5">
        <Link href="/" className="text-[1.25rem] leading-none">
          {site.name}
        </Link>
        <nav aria-label="Site" className="meta flex gap-5 text-fg-muted">
          <Link href="/#work" className="hover:text-fg">
            Work
          </Link>
          <Link href="/about" className="hover:text-fg">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
