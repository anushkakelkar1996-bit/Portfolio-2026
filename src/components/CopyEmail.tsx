"use client";

import { useEffect, useState } from "react";

// "Email me" copies the address instead of opening a mail app most people
// don't use. The label crossfades to "Copied" with a check that draws itself.
// Falls back to a normal mailto link if the clipboard is unavailable.
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  return (
    <a
      href={`mailto:${email}`}
      onClick={async (e) => {
        if (!navigator.clipboard) return;
        e.preventDefault();
        await navigator.clipboard.writeText(email);
        setCopied(true);
      }}
      className="group relative inline-grid h-9 place-items-center overflow-hidden rounded-full bg-fg px-4 text-ui text-surface transition-transform duration-(--dur-fast) active:scale-[0.97] motion-reduce:transition-none"
    >
      <span
        className={`col-start-1 row-start-1 transition duration-(--dur-slow) ease-out motion-reduce:transition-none ${
          copied ? "-translate-y-3 opacity-0 blur-[2px]" : ""
        }`}
      >
        Email me
      </span>
      <span
        aria-hidden={!copied}
        className={`col-start-1 row-start-1 flex items-center gap-1.5 transition duration-(--dur-slow) ease-out motion-reduce:transition-none ${
          copied ? "" : "translate-y-3 opacity-0 blur-[2px]"
        }`}
      >
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
          <path
            d="M3 8.5l3 3 7-7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={copied ? 0 : 1}
            className="transition-[stroke-dashoffset] delay-100 duration-(--dur-reveal) ease-out motion-reduce:transition-none"
          />
        </svg>
        Copied
      </span>
      <span role="status" className="sr-only">
        {copied ? `${email} copied to clipboard` : ""}
      </span>
    </a>
  );
}
