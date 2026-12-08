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
// The index marker takes the same colour, a shade deeper.
const INK: Record<Cover, string> = { hcp: "#141311", fund: "#141311", gfm: "#141311", tz: "#141311" };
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
  useEffect(() => {
    const own = work.find((c) => c.href && path.startsWith(c.href));
    if (own) {
      setActive(own.id);
      return;
    }
    const cards = work.map((c) => document.getElementById(c.id)).filter((e): e is HTMLElement => !!e);
    if (!cards.length) return;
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
      io.disconnect();
      cards.forEach((c) => {
        c.removeEventListener("pointerenter", enter);
        c.removeEventListener("pointerleave", leave);
      });
    };
  }, [path]);
  const now = work.find((c) => c.id === active);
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
            <span className="soft">{site.bio.split(" I design")[0]}</span>
            <span className="soft soft2">
              {("I design" + site.bio.split(" I design")[1]).split("side project")[0]}
              <Link className="sp" href={path === "/" ? "#projects" : "/#projects"} onClick={jump("projects")}>
                side project
              </Link>
              {site.bio.split("side project")[1]}
            </span>
          </p>
        </div>

        <nav className="cx" aria-label="Case studies">
          <p className="cx-h">Previously at</p>
          <ol>
            <i
              className="cx-mk"
              aria-hidden="true"
              style={{
                transform: `translateY(${Math.max(0, work.findIndex((c) => c.id === active)) * 100}%)`,
                opacity: now ? 1 : 0,
                background: now ? INK[now.cover] : undefined,
              }}
            />
            {work.map((c) => (
              <li key={c.id}>
                <Link href={path === "/" ? `#${c.id}` : `/#${c.id}`} onClick={jump(c.id)} className={c.id === active ? "on" : undefined} aria-current={c.id === active ? "true" : undefined}>
                  <span>{c.company}</span>
                  <span className="cx-yr">{c.year.replace(" – ", "–")}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>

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

      <div className={`toast${toast ? " on" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </aside>
  );
}
