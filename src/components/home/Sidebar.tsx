"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { jobs } from "@/content/home";
import { links, site } from "@/lib/site";
import { Bloom, type BloomTone } from "./Bloom";

// The pinned left column: the marbles, name and bio, the experience
// sentence with hover cards, and contact chips at the bottom.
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

  // The bio names Housecall Pro, GoFundMe and Therapize from the job list.
  const past = ["Housecall Pro", "GoFundMe", "Therapize"]
    .map((c) => jobs.find((j) => j.company === c))
    .filter((j): j is (typeof jobs)[number] => !!j);
  const [linkedin, resume] = links;

  return (
    <aside className="side">
      <div>
        <div className="ix">
          <Bloom tone={tone} />
          <p className="who">
            <b>{site.name}</b>
            <span className="soft">{site.bio}</span>
          </p>
          <p className="xs">
            Previously at{" "}
            {past.map((j, i) => (
              <span key={j.company}>
                {i === past.length - 1 ? "and " : ""}
                <Job job={j} right={i === past.length - 1} />
                {i < past.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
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

// A company name that shows a small card with role, years and one line.
function Job({ job, right }: { job: (typeof jobs)[number]; right?: boolean }) {
  const card = (
    <span className="tip" role="tooltip">
      <b>{job.role.replace(", contract", "")}</b> · {job.years.replace(" – ", "–")}
      <span>{job.short}</span>
    </span>
  );
  const cls = `hv${right ? " r" : ""}`;
  return job.anchor ? (
    <Link className={cls} href={`/#${job.anchor}`}>
      {job.company}
      {card}
    </Link>
  ) : (
    <span className={cls} tabIndex={0}>
      {job.company}
      {card}
    </span>
  );
}
