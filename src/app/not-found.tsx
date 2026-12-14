import Link from "next/link";
import type { Metadata } from "next";
import { MiniMarble } from "@/components/home/MiniMarble";
import { work } from "@/content/home";
import "./not-found.css";

export const metadata: Metadata = { title: "Page not found" };

// Shown for any address the site doesn't have: an old link, a typo.
// Same white page and marbles as the homepage, and a way straight back
// to the work.
export default function NotFound() {
  const lead = work.filter((c) => c.lead && c.href);
  return (
    <main id="content" tabIndex={-1} className="nf">
      <div className="nf-in">
        <div className="nf-marbles">
          <MiniMarble index={0} turn={0} />
          <MiniMarble index={1} turn={70} />
          <MiniMarble index={2} turn={140} />
        </div>
        <p className="nf-code">404</p>
        <h1>This page isn&rsquo;t here</h1>
        <p className="nf-line">The link may be old, or the page has moved. Everything is on the homepage.</p>
        <Link href="/" className="nf-home">Back to the portfolio</Link>
        <ul className="nf-list" aria-label="Case studies">
          {lead.map((c) => (
            <li key={c.headline}>
              <Link href={c.href ?? "/"}>
                <span>{c.index ?? c.company}</span>
                {c.headline}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
