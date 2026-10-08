import Link from "next/link";
import { site } from "@/lib/site";
import { LocalTime } from "./LocalTime";
import { Monogram } from "./Monogram";

// Sticky bar on every page: small monogram home link, local time.
export function TopBar({ bordered = false }: { bordered?: boolean }) {
  return (
    <header
      className={`sticky top-0 z-20 h-(--bar-h) bg-surface ${bordered ? "border-b border-rule" : ""}`}
    >
      <div className="mx-auto flex h-full max-w-page items-center justify-between px-gutter">
        <Link href="/" aria-label={`Ak, ${site.name}, home`} className="text-[1.75rem]">
          <Monogram />
        </Link>
        <LocalTime city={site.city} timeZone={site.timeZone} />
      </div>
    </header>
  );
}
