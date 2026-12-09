"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { work, type Cover } from "@/content/home";
import { links, site } from "@/lib/site";
import { Bloom, type BloomTone } from "./Bloom";

// The pinned left column: the marbles, name and bio, an index of the case
// studies that follows the page, and contact links at the bottom. The case in
// view turns dark in the index, and the marbles drift towards its colour.

// The marbles keep their teal and the marker stays ink for every case, so the
// page holds one palette. (Kept per case so a case can be tuned later.)
const HUE: Record<Cover, number> = { hcp: 0, fund: 0, gfm: 0, tz: 0 };

// Words in the bio that point at the work: hovering one lights its cases in
// the index below and sends the marker marble to the first of them.
const TERMS: Record<string, string[]> = {
  fintech: ["hcp-funding", "gofundme"],
  "health tech": ["therapize"],
  AI: ["hcp-funding"],
};
const TERM_RE = new RegExp(`\\b(${Object.keys(TERMS).join("|")})\\b`);
export function Sidebar({ tone }: { tone?: BloomTone } = {}) {
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const say = (msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1900);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      say(`Copied ${site.email}`);
    } catch {
      say(site.email);
    }
  };

  // Which case is in view: from the URL on a case page, from the scroll on home.
  const path = usePathname();

  // On the homepage, jump to the section without putting a #hash in the URL.
  const jump = (id: string) => (e: React.MouseEvent) => {
    if (path !== "/") return;
    e.preventDefault();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  const [active, setActive] = useState<string | null>(null);
  // Past the case studies (Projects, About) no case is in view, so the marker
  // marble rolls off the end of the track and nothing stays highlighted.
  const [past, setPast] = useState(false);
  useEffect(() => {
    const own = work.find((c) => c.href && path.startsWith(c.href));
    if (own) {
      setActive(own.id);
      return;
    }
    const after = document.getElementById("projects");
    let tick = 0;
    const check = () => {
      tick = 0;
      if (after) setPast(after.getBoundingClientRect().top < innerHeight * 0.6);
    };
    const onScroll = () => {
      if (!tick) tick = requestAnimationFrame(check);
    };
    const cards = work.map((c) => document.getElementById(c.id)).filter((e): e is HTMLElement => !!e);
    if (!cards.length) return;
    check();
    addEventListener("scroll", onScroll, { passive: true });
    // The lead is in view on arrival, so it starts marked. After that the
    // mark stays on the last case passed, so it never blinks off between cards.
    setActive((a) => a ?? work[0].id);
    const seen = new Map<string, boolean>();
    let hovered: string | null = null;
    const pick = () => {
      // GoFundMe and Therapize share a row: the one under the pointer wins.
      const id = (hovered && seen.get(hovered) ? hovered : null) ?? work.find((c) => seen.get(c.id))?.id;
      if (id) setActive(id);
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        pick();
      },
      { rootMargin: "-35% 0px -45% 0px" },
    );
    const enter = (e: Event) => {
      hovered = (e.currentTarget as HTMLElement).id;
      setActive(hovered);
    };
    const leave = () => {
      hovered = null;
      pick();
    };
    cards.forEach((c) => {
      io.observe(c);
      c.addEventListener("pointerenter", enter);
      c.addEventListener("pointerleave", leave);
    });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(tick);
      io.disconnect();
      cards.forEach((c) => {
        c.removeEventListener("pointerenter", enter);
        c.removeEventListener("pointerleave", leave);
      });
    };
  }, [path]);
  // A bio word under the pointer previews its cases without changing the scroll mark.
  const [peek, setPeek] = useState<string[] | null>(null);
  const onCase = work.some((c) => c.href && path.startsWith(c.href));
  const gone = past && !onCase;
  const lead = peek ? peek[0] : gone ? null : active;
  const now = work.find((c) => c.id === lead);
  const at = now ? work.indexOf(now) : work.length;
  const lit = (id: string) => (peek ? peek.includes(id) : now?.id === id);
  const [lede, rest] = [site.bio.split(" I design")[0], "I design" + site.bio.split(" I design")[1]];
  const hue = !tone && now ? HUE[now.cover] : 0;
  const [linkedin, resume] = links;

  return (
    <aside className="side">
      <div>
        <div className="ix">
          <div className="hue" style={{ "--hue": `${hue}deg` } as React.CSSProperties}>
            <Bloom tone={tone} />
          </div>
          <p className="who">
            <b>{site.name}</b>
            <span className="soft">
              {lede.split(TERM_RE).map((part, i) =>
                TERMS[part] ? (
                  <span key={i} className={`tm tm-${TERMS[part]}${peek === TERMS[part] ? " on" : ""}`} onPointerEnter={() => setPeek(TERMS[part])} onPointerLeave={() => setPeek(null)}>
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </span>
            <span className="soft soft2">
              {rest.split("side project")[0]}
              <Link className="sp" href={path === "/" ? "#projects" : "/#projects"} onClick={jump("projects")}>
                side project
              </Link>
              {rest.split("side project")[1]}
            </span>
          </p>
        </div>

        <nav className={`cx${peek ? " peek" : ""}`} aria-label="Case studies">
          <p className="cx-h">Selected work</p>
          <ol style={{ "--at": at } as React.CSSProperties}>
            {/* A tiny marble on the track: it rolls (turning by the distance
                travelled) to the case in view. */}
            <i className="cx-mk" aria-hidden="true" style={{ opacity: now ? 1 : 0 } as React.CSSProperties}>
              <i />
            </i>
            {work.map((c) => (
              <li key={c.id} className={now?.id === c.id ? "open" : undefined}>
                <Link href={path === "/" ? `#${c.id}` : `/#${c.id}`} onClick={jump(c.id)} className={lit(c.id) ? "on" : undefined} aria-current={!peek && now?.id === c.id ? "true" : undefined}>
                  <span className="cx-co">{c.company}</span>
                  <span className="cx-yr">{c.span}</span>
                </Link>
                {/* the one-liner opens under the case in view */}
                <div className="cx-ln">
                  <p>{c.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </nav>

      {site.status && (
        <p className="status">
          <i aria-hidden="true" />
          {site.status}
        </p>
      )}
      </div>

      <div className="foot">
      <div className="chips">
        <button className="chip" type="button" onClick={copyEmail}>
          <svg className="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
            <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
            <path d="M3 5.5l7 5.5 7-5.5" />
          </svg>
          Email
        </button>
        <a className="chip" href={linkedin.href} target="_blank" rel="noreferrer">
          <svg className="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2.5" y="2.5" width="15" height="15" rx="3" />
            <path d="M6.5 9v5M6.5 6.5v.01M9.5 14V9M9.5 11.5c0-1.5 1-2.5 2.2-2.5s2 .8 2 2.3V14" />
          </svg>
          {linkedin.label}
        </a>
        <a className="chip" href={resume.href}>
          <svg className="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 2.5h6.5l3.5 3.5v11.5H5z" />
            <path d="M11.5 2.5V6H15M7.5 10h5M7.5 13h5" />
          </svg>
          {resume.label}
        </a>
      </div>
      </div>

      <div className={`toast${toast ? " on" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </aside>
  );
}
